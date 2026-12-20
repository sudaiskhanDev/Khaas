
import { NextResponse } from "next/server";

import { logoutAdmin } from "@/backend/controllers/authController.js";

// ======================================
// ADMIN LOGOUT API
// POST /api/auth/logout
// ======================================

export async function POST() {
  try {
    // Execute logout controller
    const result = await logoutAdmin();

    // Create response
    const response = NextResponse.json(
      {
        success: true,
        message: result.message,
      },
      { status: 200 }
    );

    // Clear authentication cookie
    response.cookies.set("adminToken", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    });

    return response;

  } catch (error) {
    console.error("Admin Logout Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Logout failed",
      },
      { status: 500 }
    );
  }
}
