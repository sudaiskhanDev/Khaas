
import { NextResponse } from "next/server";

import { registerAdmin } from "@/backend/controllers/authController.js";

// ======================================
// REGISTER ADMIN API
// POST /api/auth/register
// ======================================

export async function POST(request) {
  try {
    // Receive registration data
    const body = await request.json();

    const { name, email, password, setupKey } = body;

    // Register admin through controller
    const admin = await registerAdmin({
      name,
      email,
      password,
      setupKey,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Admin registered successfully",
        admin,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Admin Registration Error:", error);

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
