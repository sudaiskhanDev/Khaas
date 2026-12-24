
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    // PRODUCT NAME
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },

    // PRODUCT SLUG
    slug: {
      type: String,
      required: [true, "Product slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    // BRAND
    brand: {
      type: String,
      required: [true, "Brand is required"],
      trim: true,
    },

    // CATEGORY
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },

    // GENDER
    gender: {
      type: String,
      required: [true, "Gender is required"],
      enum: ["Men", "Women", "Unisex"],
    },

    // PRODUCT PRICE
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },

    // SHORT DESCRIPTION
    shortDescription: {
      type: String,
      required: [true, "Short description is required"],
      trim: true,
    },

    // FULL DESCRIPTION
    fullDescription: {
      type: String,
      required: [true, "Full description is required"],
      trim: true,
    },

    // PRODUCT IMAGES
    images: {
      type: [
        {
          url: {
            type: String,
            required: true,
          },

          publicId: {
            type: String,
            required: true,
          },
        },
      ],
      default: [],
      validate: {
        validator: function (images) {
          return images.length <= 10;
        },
        message: "Maximum 10 product images are allowed",
      },
    },

    // MAIN PRODUCT IMAGE
    mainImage: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// PRODUCT MODEL
const Product =
  mongoose.models.Product ||
  mongoose.model("Product", productSchema);

export default Product;
