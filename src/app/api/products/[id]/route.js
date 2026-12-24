
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
  getProductById,
  updateProduct,
  deleteProduct,
} from "@/backend/controllers/productController";

import { authorizeAdmin } from "@/backend/middleware/authMiddleware";

export const runtime = "nodejs";

// GET SINGLE PRODUCT
export async function GET(request, { params }) {
  try {
    const { id } = await params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    const product = await getProductById(id);

    return NextResponse.json(
      { success: true, product },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET SINGLE PRODUCT ERROR:", error);

    return NextResponse.json(
      { success: false, message: error.message },
      { status: error.message === "Product not found" ? 404 : 500 }
    );
  }
}

// UPDATE PRODUCT
export async function PUT(request, { params }) {
  try {
    const { id } = await params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    // ADMIN AUTHENTICATION
    const cookieStore = await cookies();
    const token = cookieStore.get("adminToken")?.value;

    await authorizeAdmin(token);

    // READ FORMDATA
    const formData = await request.formData();

    let removeImagePublicIds = [];

    try {
      removeImagePublicIds = JSON.parse(
        formData.get("removeImagePublicIds") || "[]"
      );
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid image removal data" },
        { status: 400 }
      );
    }

    if (!Array.isArray(removeImagePublicIds)) {
      return NextResponse.json(
        { success: false, message: "Image removal data must be an array" },
        { status: 400 }
      );
    }

    // EXTRACT UPDATED PRODUCT DATA
    const updateData = {
      name: formData.get("name"),
      slug: formData.get("slug"),
      brand: formData.get("brand"),
      category: formData.get("category"),
      gender: formData.get("gender"),

      // PRODUCT PRICE
      price: formData.get("price"),

      shortDescription: formData.get("shortDescription"),
      fullDescription: formData.get("fullDescription"),

      // GET NEW IMAGES
      images: formData
        .getAll("images")
        .filter(
          (file) =>
            file &&
            typeof file.arrayBuffer === "function" &&
            file.size > 0
        ),

      removeImagePublicIds,
    };

    // UPDATE PRODUCT
    const product = await updateProduct(id, updateData);

    return NextResponse.json(
      {
        success: true,
        message: "Product updated successfully",
        product,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("UPDATE PRODUCT ERROR:", error);

    const status =
      error.statusCode ||
      (error.message === "Product not found" ? 404 :
      error.message?.includes("slug") ? 409 : 400);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to update product",
      },
      { status }
    );
  }
}

// DELETE PRODUCT
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    // ADMIN AUTHENTICATION
    const cookieStore = await cookies();
    const token = cookieStore.get("adminToken")?.value;

    await authorizeAdmin(token);

    // DELETE PRODUCT
    const result = await deleteProduct(id);

    return NextResponse.json(
      {
        success: true,
        message: result.message,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE PRODUCT ERROR:", error);

    const status =
      error.statusCode ||
      (error.message === "Product not found" ? 404 : 400);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to delete product",
      },
      { status }
    );
  }
}
