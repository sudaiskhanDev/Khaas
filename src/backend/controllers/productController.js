
import connectDB from "../config/db";
import Product from "../models/Product";
import {
  uploadImage,
  deleteImage,
} from "../config/cloudinary";

// IMAGE VALIDATION
const validateImages = (images) => {
  if (!Array.isArray(images)) {
    throw new Error("Images must be an array");
  }

  if (images.length > 10) {
    throw new Error("Maximum 10 product images are allowed");
  }

  for (const file of images) {
    if (!file || typeof file.arrayBuffer !== "function") {
      throw new Error("Invalid image file");
    }

    if (!file.type?.startsWith("image/")) {
      throw new Error("Only image files are allowed");
    }

    if (file.size > 10 * 1024 * 1024) {
      throw new Error("Each image must be smaller than 10MB");
    }
  }
};

// UPLOAD MULTIPLE IMAGES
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
    // Cleanup already uploaded images if another upload fails
    await Promise.allSettled(
      uploadedImages.map((image) => deleteImage(image.publicId))
    );

    throw error;
  }
};

// DELETE CLOUDINARY IMAGES
const removeCloudinaryImages = async (images = []) => {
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

// CREATE PRODUCT
export const createProduct = async (productData) => {
  await connectDB();

  const {
    name,
    slug,
    brand,
    category,
    gender,
    shortDescription,
    fullDescription,
    images = [],
  } = productData;

  const existingProduct = await Product.findOne({ slug });

  if (existingProduct) {
    throw new Error("Product with this slug already exists");
  }

  // Upload images to Cloudinary
  const uploadedImages = await uploadProductImages(images);

  try {
    const product = await Product.create({
      name,
      slug,
      brand,
      category,
      gender,
      shortDescription,
      fullDescription,
      images: uploadedImages,
      mainImage: uploadedImages[0]?.url || null,
    });

    return product;
  } catch (error) {
    // Remove uploaded images if MongoDB creation fails
    await removeCloudinaryImages(uploadedImages);

    throw error;
  }
};

// GET ALL PRODUCTS
export const getProducts = async () => {
  await connectDB();

  const products = await Product.find()
    .sort({ createdAt: -1 })
    .lean();

  return products;
};

// GET SINGLE PRODUCT
export const getProductById = async (productId) => {
  await connectDB();

  const product = await Product.findById(productId).lean();

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

// UPDATE PRODUCT
export const updateProduct = async (productId, updateData) => {
  await connectDB();

  const {
    images = [],
    removeImagePublicIds = [],
    ...productFields
  } = updateData;

  const allowedFields = [
    "name",
    "slug",
    "brand",
    "category",
    "gender",
    "shortDescription",
    "fullDescription",
  ];

  const filteredData = {};

  for (const field of allowedFields) {
    if (productFields[field] !== undefined) {
      filteredData[field] = productFields[field];
    }
  }

  const existingProduct = await Product.findById(productId);

  if (!existingProduct) {
    throw new Error("Product not found");
  }

  // Check duplicate slug
  if (filteredData.slug) {
    const duplicateProduct = await Product.findOne({
      slug: filteredData.slug,
      _id: { $ne: productId },
    });

    if (duplicateProduct) {
      throw new Error("This slug is already in use");
    }
  }

  // Validate new images
  validateImages(images);

  if (!Array.isArray(removeImagePublicIds)) {
    throw new Error("removeImagePublicIds must be an array");
  }

  // Find images requested for removal
  const imagesToRemove = existingProduct.images.filter((image) =>
    removeImagePublicIds.includes(image.publicId)
  );

  // Keep remaining existing images
  const remainingImages = existingProduct.images.filter(
    (image) =>
      !removeImagePublicIds.includes(image.publicId)
  );

  // Check maximum image limit
  if (remainingImages.length + images.length > 10) {
    throw new Error("Maximum 10 product images are allowed");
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
      await removeCloudinaryImages(uploadedImages);
      throw new Error("Product not found");
    }

    // Delete removed images only after successful database update
    await removeCloudinaryImages(imagesToRemove);

    return product;
  } catch (error) {
    // Cleanup newly uploaded images if database update fails
    await removeCloudinaryImages(uploadedImages);

    throw error;
  }
};

// DELETE PRODUCT
export const deleteProduct = async (productId) => {
  await connectDB();

  const product = await Product.findById(productId);

  if (!product) {
    throw new Error("Product not found");
  }

  // Delete product from MongoDB
  await Product.findByIdAndDelete(productId);

  // Delete all associated Cloudinary images
  await removeCloudinaryImages(product.images);

  return {
    message: "Product deleted successfully",
  };
};
