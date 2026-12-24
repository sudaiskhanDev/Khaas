
import connectDB from "../config/db";
import Product from "../models/Product";
import {
  uploadImage,
  deleteImage,
} from "../config/cloudinary";

// ============================================
// CUSTOM ERROR
// ============================================

const createError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// ============================================
// PRICE VALIDATION
// ============================================

const validatePrice = (price) => {
  if (
    price === undefined ||
    price === null ||
    (typeof price === "string" && price.trim() === "") ||
    !["string", "number"].includes(typeof price)
  ) {
    throw createError("A valid product price is required");
  }

  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice) || numericPrice < 0) {
    throw createError("Price must be a valid non-negative number");
  }

  return numericPrice;
};

// ============================================
// IMAGE VALIDATION
// ============================================

const validateImages = (images) => {
  if (!Array.isArray(images)) {
    throw createError("Images must be an array");
  }

  if (images.length > 10) {
    throw createError("Maximum 10 product images are allowed");
  }

  for (const file of images) {
    if (!file || typeof file.arrayBuffer !== "function") {
      throw createError("Invalid image file");
    }

    if (!file.type?.startsWith("image/")) {
      throw createError("Only image files are allowed");
    }

    if (file.size > 10 * 1024 * 1024) {
      throw createError("Each image must be smaller than 10MB");
    }
  }
};

// ============================================
// UPLOAD MULTIPLE IMAGES
// ============================================

const uploadProductImages = async (images = []) => {
  validateImages(images);

  const uploadedImages = [];

  try {
    for (const file of images) {
      const uploaded = await uploadImage(file);
      uploadedImages.push(uploaded);
    }

    return uploadedImages;
  } catch (error) {
    await Promise.allSettled(
      uploadedImages.map((image) =>
        deleteImage(image.publicId)
      )
    );

    throw error;
  }
};

// ============================================
// DELETE CLOUDINARY IMAGES
// ============================================

const removeCloudinaryImages = async (images = []) => {
  if (!images.length) return;

  const results = await Promise.allSettled(
    images.map((image) => deleteImage(image.publicId))
  );

  const failed = results.filter(
    (result) => result.status === "rejected"
  );

  if (failed.length > 0) {
    console.error(
      "Some Cloudinary images could not be deleted:",
      failed
    );
  }
};

// ============================================
// CREATE PRODUCT
// ============================================

export const createProduct = async (productData) => {
  await connectDB();

  const {
    name,
    slug,
    brand,
    category,
    gender,
    price,
    shortDescription,
    fullDescription,
    images = [],
  } = productData;

  const validatedPrice = validatePrice(price);

  const existingProduct = await Product.findOne({ slug });

  if (existingProduct) {
    throw createError(
      "Product with this slug already exists",
      409
    );
  }

  const uploadedImages = await uploadProductImages(images);

  try {
    const product = await Product.create({
      name,
      slug,
      brand,
      category,
      gender,
      price: validatedPrice,
      shortDescription,
      fullDescription,
      images: uploadedImages,
      mainImage: uploadedImages[0]?.url || null,
    });

    return product;
  } catch (error) {
    await removeCloudinaryImages(uploadedImages);
    throw error;
  }
};

// ============================================
// GET ALL PRODUCTS
// ============================================

export const getProducts = async () => {
  await connectDB();

  const products = await Product.find()
    .sort({ createdAt: -1 })
    .lean();

  return products;
};

// ============================================
// GET SINGLE PRODUCT
// ============================================

export const getProductById = async (productId) => {
  await connectDB();

  const product = await Product.findById(productId).lean();

  if (!product) {
    throw createError("Product not found", 404);
  }

  return product;
};

// ============================================
// UPDATE PRODUCT
// ============================================

export const updateProduct = async (productId, updateData) => {
  await connectDB();

  const {
    images = [],
    removeImagePublicIds = [],
    ...productFields
  } = updateData;

  // Only these fields can be updated
  const allowedFields = [
    "name",
    "slug",
    "brand",
    "category",
    "gender",
    "price",
    "shortDescription",
    "fullDescription",
  ];

  const filteredData = {};

  for (const field of allowedFields) {
    if (productFields[field] !== undefined) {
      if (field === "price") {
        filteredData.price = validatePrice(productFields.price);
      } else {
        filteredData[field] = productFields[field];
      }
    }
  }

  // Find existing product
  const existingProduct = await Product.findById(productId);

  if (!existingProduct) {
    throw createError("Product not found", 404);
  }

  // Check duplicate slug
  if (filteredData.slug) {
    const duplicateProduct = await Product.findOne({
      slug: filteredData.slug,
      _id: { $ne: productId },
    });

    if (duplicateProduct) {
      throw createError(
        "This slug is already in use",
        409
      );
    }
  }

  // Validate new images
  validateImages(images);

  // Validate image removal data
  if (!Array.isArray(removeImagePublicIds)) {
    throw createError(
      "removeImagePublicIds must be an array"
    );
  }

  // Find images requested for removal
  const imagesToRemove = existingProduct.images.filter(
    (image) =>
      removeImagePublicIds.includes(image.publicId)
  );

  // Keep remaining images
  const remainingImages = existingProduct.images.filter(
    (image) =>
      !removeImagePublicIds.includes(image.publicId)
  );

  // Check total image limit
  if (remainingImages.length + images.length > 10) {
    throw createError(
      "Maximum 10 product images are allowed"
    );
  }

  // Upload new images
  const uploadedImages = await uploadProductImages(images);

  const finalImages = [
    ...remainingImages.map((image) => ({
      url: image.url,
      publicId: image.publicId,
    })),
    ...uploadedImages,
  ];

  try {
    const product = await Product.findByIdAndUpdate(
      productId,
      {
        ...filteredData,
        images: finalImages,
        mainImage: finalImages[0]?.url || null,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!product) {
      throw createError("Product not found", 404);
    }

    // Delete old images only after successful database update
    await removeCloudinaryImages(imagesToRemove);

    return product;
  } catch (error) {
    // Delete newly uploaded images if database update fails
    await removeCloudinaryImages(uploadedImages);

    throw error;
  }
};

// ============================================
// DELETE PRODUCT
// ============================================

export const deleteProduct = async (productId) => {
  await connectDB();

  const product = await Product.findById(productId);

  if (!product) {
    throw createError("Product not found", 404);
  }

  // Delete from MongoDB
  await Product.findByIdAndDelete(productId);

  // Delete associated Cloudinary images
  await removeCloudinaryImages(product.images);

  return {
    message: "Product deleted successfully",
  };
};
