
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import connectDB from "../config/db.js";
import Admin from "../models/Admin.js";

// ======================================
// COMMON HELPERS
// ======================================

// Custom error with HTTP status code
const authError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Get JWT secret
const getJWTSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return secret;
};

// Format admin data without password
const formatAdmin = (admin) => ({
  id: admin._id.toString(),
  name: admin.name,
  email: admin.email,
  role: admin.role,
  isActive: admin.isActive,
  createdAt: admin.createdAt,
});

// Generate JWT token
const generateToken = (adminId) => {
  return jwt.sign(
    { id: adminId.toString() },
    getJWTSecret(),
    { expiresIn: "7d" }
  );
};

// ======================================
// 1. REGISTER ADMIN
// ======================================

export const registerAdmin = async ({
  name,
  email,
  password,
  setupKey,
}) => {
  await connectDB();

  // ------------------------------------
  // Validate required fields
  // ------------------------------------

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof setupKey !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !password ||
    !setupKey.trim()
  ) {
    throw authError("All fields are required", 400);
  }

  // ------------------------------------
  // Verify admin setup key
  // ------------------------------------

  const adminSetupKey = process.env.ADMIN_SETUP_KEY;

  if (!adminSetupKey) {
    throw new Error("ADMIN_SETUP_KEY is not configured");
  }

  const normalizedSetupKey = setupKey.trim();
  const normalizedAdminSetupKey = adminSetupKey.trim();

  // Safe debugging: never print actual secrets
  console.log("ADMIN SETUP KEY DEBUG:", {
    receivedKey: Boolean(setupKey),
    envKeyLoaded: Boolean(adminSetupKey),
    receivedLength: normalizedSetupKey.length,
    envLength: normalizedAdminSetupKey.length,
    keysMatch: normalizedSetupKey === normalizedAdminSetupKey,
  });

  if (normalizedSetupKey !== normalizedAdminSetupKey) {
    throw authError("Invalid admin setup key", 403);
  }

  // ------------------------------------
  // Normalize name and email
  // ------------------------------------

  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  // ------------------------------------
  // Validate name
  // ------------------------------------

  if (
    normalizedName.length < 2 ||
    normalizedName.length > 50
  ) {
    throw authError(
      "Name must be between 2 and 50 characters",
      400
    );
  }

  // ------------------------------------
  // Validate email
  // ------------------------------------

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(normalizedEmail)) {
    throw authError("Invalid email address", 400);
  }

  // ------------------------------------
  // Validate password
  // ------------------------------------

  if (password.length < 8) {
    throw authError(
      "Password must be at least 8 characters",
      400
    );
  }

  // ------------------------------------
  // Check existing admin
  // ------------------------------------

  const existingAdmin = await Admin.findOne();

  if (existingAdmin) {
    throw authError(
      "Admin account already exists",
      409
    );
  }

  // ------------------------------------
  // Hash password
  // ------------------------------------

  const hashedPassword = await bcrypt.hash(password, 12);

  // ------------------------------------
  // Create admin
  // ------------------------------------

  try {
    const admin = await Admin.create({
      name: normalizedName,
      email: normalizedEmail,
      password: hashedPassword,
    });

    return formatAdmin(admin);

  } catch (error) {
    if (error.code === 11000) {
      throw authError(
        "Admin email already exists",
        409
      );
    }

    throw error;
  }
};

// ======================================
// 2. LOGIN ADMIN
// ======================================

export const loginAdmin = async ({ email, password }) => {
  await connectDB();

  // Validate input
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    throw authError(
      "Email and password are required",
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  // Find admin and include password
  const admin = await Admin.findOne({
    email: normalizedEmail,
  }).select("+password");

  if (!admin) {
    throw authError(
      "Invalid email or password",
      401
    );
  }

  // Check account status
  if (!admin.isActive) {
    throw authError(
      "Admin account is inactive",
      403
    );
  }

  // Compare password
  const isPasswordValid = await bcrypt.compare(
    password,
    admin.password
  );

  if (!isPasswordValid) {
    throw authError(
      "Invalid email or password",
      401
    );
  }

  // Generate JWT
  const token = generateToken(admin._id);

  return {
    admin: formatAdmin(admin),
    token,
  };
};

// ======================================
// 3. LOGOUT ADMIN
// ======================================

export const logoutAdmin = async () => {
  // Actual HTTP-only cookie clearing
  // is handled by the Next.js logout route.

  return {
    success: true,
    message: "Admin logged out successfully",
  };
};

// ======================================
// 4. GET CURRENT ADMIN
// ======================================

export const getCurrentAdmin = async (adminId) => {
  await connectDB();

  if (!adminId) {
    throw authError(
      "Admin ID is required",
      400
    );
  }

  const admin = await Admin.findById(adminId);

  if (!admin) {
    throw authError(
      "Admin account not found",
      404
    );
  }

  if (!admin.isActive) {
    throw authError(
      "Admin account is inactive",
      403
    );
  }

  return formatAdmin(admin);
};

// ======================================
// 5. VERIFY ADMIN TOKEN
// ======================================

export const verifyAdmin = async (token) => {
  await connectDB();

  if (!token) {
    throw authError(
      "Authentication token is required",
      401
    );
  }

  let decoded;

  try {
    decoded = jwt.verify(
      token,
      getJWTSecret()
    );

  } catch (error) {
    if (
      error.name === "TokenExpiredError" ||
      error.name === "JsonWebTokenError"
    ) {
      throw authError(
        "Invalid or expired token",
        401
      );
    }

    throw error;
  }

  if (!decoded.id) {
    throw authError(
      "Invalid authentication token",
      401
    );
  }

  const admin = await Admin.findById(decoded.id);

  if (!admin) {
    throw authError(
      "Admin account not found",
      401
    );
  }

  if (!admin.isActive) {
    throw authError(
      "Admin account is inactive",
      403
    );
  }

  return formatAdmin(admin);
};
