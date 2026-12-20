
import { verifyAdmin } from "../controllers/authController.js";

// ======================================
// ADMIN AUTHENTICATION MIDDLEWARE
// ======================================

export const authMiddleware = async (token) => {
  if (!token) {
    const error = new Error("Authentication required");
    error.statusCode = 401;
    throw error;
  }

  // Verify JWT and fetch authenticated admin
  const admin = await verifyAdmin(token);

  return admin;
};

// ======================================
// ADMIN AUTHORIZATION MIDDLEWARE
// ======================================

export const authorizeAdmin = async (token) => {
  const admin = await authMiddleware(token);

  if (admin.role !== "admin") {
    const error = new Error("Access denied. Admin permission required");
    error.statusCode = 403;
    throw error;
  }

  return admin;
};
