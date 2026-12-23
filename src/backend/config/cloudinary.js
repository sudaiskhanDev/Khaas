
import { v2 as cloudinary } from "cloudinary";

// Cloudinary Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
console.log("Cloudinary Environment Check:", {
  cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  apiKeyLoaded: Boolean(process.env.CLOUDINARY_API_KEY),
  apiSecretLoaded: Boolean(process.env.CLOUDINARY_API_SECRET),
});
// Upload Product Image
export const uploadImage = async (file) => {
  try {
    // Convert Next.js File into Base64
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const base64Image = buffer.toString("base64");

    const fileData = `data:${file.type};base64,${base64Image}`;

    // Upload Image to Cloudinary
    const result = await cloudinary.uploader.upload(fileData, {
      folder: "ecommerce/products",
      resource_type: "image",
    });

    return {
      url: result.secure_url,
      publicId: result.public_id,
    };
  } catch (error) {
    throw new Error(`Image upload failed: ${error.message}`);
  }
};

// Delete Product Image
export const deleteImage = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);

    return result;
  } catch (error) {
    throw new Error(`Image deletion failed: ${error.message}`);
  }
};

export default cloudinary;
