
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { authMiddleware } from "@/backend/middleware/authMiddleware.js";

// ======================================
// GET CURRENT ADMIN API
// GET /api/auth/me
// ======================================

export async function GET() {
  try {
    // Read authentication cookie
    const cookieStore = await cookies();

    const token = cookieStore.get("adminToken")?.value;

    // Verify admin authentication
    const admin = await authMiddleware(token);

    return NextResponse.json(
      {
        success: true,
        message: "Admin authenticated successfully",
        admin,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Get Current Admin Error:", error);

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
