
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
  createProduct,
  getProducts,
} from "@/backend/controllers/productController";

import { authorizeAdmin } from "@/backend/middleware/authMiddleware";

// CREATE PRODUCT
export async function POST(request) {
  try {
    // ADMIN AUTHENTICATION
    const cookieStore = await cookies();
    const token = cookieStore.get("adminToken")?.value;

    await authorizeAdmin(token);

    // READ FORMDATA
    const formData = await request.formData();

    // EXTRACT PRODUCT DATA
    const productData = {
      name: formData.get("name"),
      slug: formData.get("slug"),
      brand: formData.get("brand"),
      category: formData.get("category"),
      gender: formData.get("gender"),

      // PRODUCT PRICE
      price: formData.get("price"),

      shortDescription: formData.get("shortDescription"),
      fullDescription: formData.get("fullDescription"),

      // GET MULTIPLE IMAGES
      images: formData
        .getAll("images")
        .filter((file) => file.size > 0),
    };

    // CREATE PRODUCT
    const product = await createProduct(productData);

    return NextResponse.json(
      {
        success: true,
        message: "Product created successfully",
        product,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to create product",
      },
      {
        status: error.message?.includes("slug") ? 409 : 400,
      }
    );
  }
}

// GET ALL PRODUCTS
export async function GET() {
  try {
    const products = await getProducts();

    return NextResponse.json(
      {
        success: true,
        products,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("GET PRODUCTS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to fetch products",
      },
      { status: 500 }
    );
  }
}
