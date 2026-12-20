
import { NextResponse } from "next/server";

import { loginAdmin } from "@/backend/controllers/authController.js";

// ======================================
// ADMIN LOGIN API
// POST /api/auth/login
// ======================================

export async function POST(request) {
  try {
    // Receive login data
    const body = await request.json();

    const { email, password } = body;

    // Authenticate admin
    const result = await loginAdmin({
      email,
      password,
    });

    const { admin, token } = result;

    // Create response
    const response = NextResponse.json(
      {
        success: true,
        message: "Login successful",
        admin,
      },
      { status: 200 }
    );

    // Store JWT in HTTP-only cookie
    response.cookies.set("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;

  } catch (error) {
    console.error("Admin Login Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.statusCode
          ? error.message
          : "Internal server error",
      },
      {
        status: error.statusCode || 500,
      }
    );
  }
}
