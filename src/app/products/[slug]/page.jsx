
import connectDB from "../../../backend/config/db";
import Product from "../../../backend/models/Product";
import ProductDetailsClient from "./ProductDetailsClient";

// =============================================
// WEBSITE URL
// =============================================

function getWebsiteUrl() {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return url.replace(/\/+$/, "");
}

// =============================================
// FETCH PRODUCT BY SLUG
// =============================================

async function getProduct(slug) {
  try {
    await connectDB();

    const product = await Product.findOne({
      slug: String(slug).toLowerCase(),
    })
      .select(
        "name slug brand category gender price shortDescription images mainImage"
      )
      .lean();

    if (!product) return null;

    return product;
  } catch (error) {
    console.error("Product metadata fetch error:", error);
    return null;
  }
}

// =============================================
// DYNAMIC SEO + OPEN GRAPH METADATA
// =============================================

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const websiteUrl = getWebsiteUrl();

  const product = await getProduct(slug);

  if (!product) {
    return {
      title: "Product Not Found | Khaas Fragrance",
      description: "This fragrance could not be found.",
    };
  }

  const title = `${product.name} | Khaas Fragrance`;

  const description =
    product.shortDescription ||
    `Discover ${product.name} by ${product.brand || "Khaas Fragrance"}. Explore this fragrance at Khaas Fragrance.`;

  const productUrl = `${websiteUrl}/products/${encodeURIComponent(
    product.slug
  )}`;

  // Main image with fallback to first product image
  const imageUrl =
    product.mainImage ||
    product.images?.[0]?.url ||
    null;

  let absoluteImageUrl = null;

  if (imageUrl) {
    try {
      absoluteImageUrl = new URL(imageUrl, websiteUrl).toString();
    } catch (error) {
      console.error("Invalid product image URL:", error);
    }
  }

  return {
    metadataBase: new URL(websiteUrl),

    title,

    description,

    alternates: {
      canonical: productUrl,
    },

    openGraph: {
      title,
      description,
      url: productUrl,
      siteName: "Khaas Fragrance",
      locale: "en_PK",
      type: "website",

      ...(absoluteImageUrl && {
        images: [
          {
            url: absoluteImageUrl,
            width: 1200,
            height: 1200,
            alt: product.name,
          },
        ],
      }),
    },

    twitter: {
      card: absoluteImageUrl
        ? "summary_large_image"
        : "summary",
      title,
      description,

      ...(absoluteImageUrl && {
        images: [absoluteImageUrl],
      }),
    },
  };
}

// =============================================
// SERVER PAGE
// =============================================

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;

  return <ProductDetailsClient slug={slug} />;
}
