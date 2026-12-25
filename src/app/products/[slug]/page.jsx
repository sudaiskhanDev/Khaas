
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { generateWhatsAppLink } from "@/lib/whatsapp";

// =============================================
// HELPERS
// =============================================

function extractProducts(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.products)) return data.products;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.products)) return data.data.products;
  if (Array.isArray(data?.result?.products)) return data.result.products;

  return [];
}

function getProductImages(product) {
  const images = [];

  if (typeof product?.mainImage === "string" && product.mainImage.trim()) {
    images.push(product.mainImage);
  } else if (product?.mainImage?.url) {
    images.push(product.mainImage.url);
  }

  if (Array.isArray(product?.images)) {
    product.images.forEach((image) => {
      const url = typeof image === "string" ? image : image?.url;

      if (url && !images.includes(url)) {
        images.push(url);
      }
    });
  }

  return images;
}

function formatPrice(price) {
  const value = Number(price);

  if (!Number.isFinite(value)) return "Price unavailable";

  return `Rs. ${value.toLocaleString("en-PK", {
    maximumFractionDigits: 2,
  })}`;
}

function formatLabel(value) {
  if (!value) return "";

  return String(value)
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

// =============================================
// IMAGE GALLERY
// =============================================

function ProductGallery({ images, productName }) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [images]);

  const currentImage = images[activeImage];

  return (
    <div className="w-full">
      {/* Main Image */}
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl bg-[#f3f0eb]">
        {currentImage ? (
          <img
            src={currentImage}
            alt={productName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-center text-[#a69b8c]">
            <p className="text-sm">Product image not available</p>
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#514536]">
          Khaas Fragrance
        </span>
      </div>

      {/* Thumbnail Images */}
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={activeImage === index}
              className={`aspect-square overflow-hidden rounded-lg border-2 transition ${
                activeImage === index
                  ? "border-[#9a7950]"
                  : "border-transparent hover:border-[#c7b59b]"
              }`}
            >
              <img
                src={image}
                alt={`${productName} image ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// =============================================
// RELATED PRODUCT CARD
// =============================================

function RelatedProductCard({ product }) {
  const images = getProductImages(product);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group overflow-hidden rounded-xl border border-[#eae5dd] bg-white transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="aspect-[4/5] overflow-hidden bg-[#f3f0eb]">
        {images[0] ? (
          <img
            src={images[0]}
            alt={product.name || "Fragrance"}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-[#a69b8c]">
            No image
          </div>
        )}
      </div>

      <div className="p-4">
        {product.brand && (
          <p className="mb-1 text-[10px] uppercase tracking-widest text-[#a18b6c]">
            {product.brand}
          </p>
        )}

        <h3 className="line-clamp-1 text-sm font-semibold text-[#28231e]">
          {product.name}
        </h3>

        <p className="mt-2 text-sm font-bold text-[#514332]">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}

// =============================================
// MAIN PRODUCT DETAIL PAGE
// =============================================

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug;

  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------------------------------------
  // FETCH PRODUCT DATA
  // ---------------------------------------------

  const loadProduct = useCallback(async () => {
    if (!slug) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/products", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ||
          data?.error ||
          `Unable to load products (${response.status})`
        );
      }

      if (data?.success === false) {
        throw new Error(data?.message || "Unable to load products.");
      }

      const products = extractProducts(data);

      setAllProducts(products);

      const matchedProduct = products.find(
        (item) =>
          String(item.slug || "").toLowerCase() ===
          String(slug).toLowerCase()
      );

      if (!matchedProduct) {
        setProduct(null);
        setError("Product not found.");
        return;
      }

      setProduct(matchedProduct);
    } catch (err) {
      console.error("Product detail error:", err);
      setError(err.message || "Unable to load product details.");
      setProduct(null);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  // ---------------------------------------------
  // PRODUCT IMAGES
  // ---------------------------------------------

  const images = useMemo(
    () => (product ? getProductImages(product) : []),
    [product]
  );

  // ---------------------------------------------
  // RELATED PRODUCTS
  // ---------------------------------------------

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return allProducts
      .filter(
        (item) =>
          item._id !== product._id &&
          item.slug !== product.slug &&
          item.category &&
          String(item.category).toLowerCase() ===
            String(product.category || "").toLowerCase()
      )
      .slice(0, 4);
  }, [allProducts, product]);

  // =============================================
  // WHATSAPP ENQUIRY
  // =============================================

  const handleWhatsAppEnquiry = useCallback(() => {
    if (!product) return;

    const productUrl = `${window.location.origin}/products/${encodeURIComponent(
      product.slug
    )}`;

    const whatsappLink = generateWhatsAppLink(
      product,
      productUrl
    );

    window.open(
      whatsappLink,
      "_blank",
      "noopener,noreferrer"
    );
  }, [product]);

  // =============================================
  // LOADING STATE
  // =============================================

  if (loading) {
    return (
      <main className="min-h-screen bg-[#fbfaf8] px-6 py-20">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="mb-10 h-4 w-48 rounded bg-[#eae5dd]" />

          <div className="grid gap-10 lg:grid-cols-2">
            <div className="aspect-[4/5] rounded-xl bg-[#eae5dd]" />

            <div className="space-y-6 py-5">
              <div className="h-4 w-1/3 rounded bg-[#eae5dd]" />
              <div className="h-10 w-3/4 rounded bg-[#eae5dd]" />
              <div className="h-6 w-1/2 rounded bg-[#eae5dd]" />
              <div className="h-24 rounded bg-[#eae5dd]" />
              <div className="h-12 rounded bg-[#eae5dd]" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  // =============================================
  // ERROR / NOT FOUND STATE
  // =============================================

  if (error || !product) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#fbfaf8] px-6">
        <div className="max-w-md text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#a18b6c]">
            Khaas Fragrance
          </p>

          <h1 className="text-3xl font-semibold text-[#28231e]">
            {error === "Product not found."
              ? "Product Not Found"
              : "Something Went Wrong"}
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#827b72]">
            {error}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="bg-[#30291f] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#9a7950]"
            >
              Back to Shop
            </Link>

            <button
              type="button"
              onClick={loadProduct}
              className="border border-[#30291f] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#30291f] transition hover:bg-[#30291f] hover:text-white"
            >
              Try Again
            </button>
          </div>
        </div>
      </main>
    );
  }

  // =============================================
  // PRODUCT DETAIL UI
  // =============================================

  return (
    <main className="min-h-screen bg-[#fbfaf8] text-[#28231e]">

      {/* BREADCRUMB */}

      <div className="border-b border-[#eae5dd] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-5 sm:px-6">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-[#827b72]">
            <Link href="/" className="hover:text-[#9a7950]">
              Home
            </Link>

            <span>/</span>

            <Link href="/shop" className="hover:text-[#9a7950]">
              Shop
            </Link>

            <span>/</span>

            <span className="font-semibold text-[#514332]">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* MAIN PRODUCT SECTION */}

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT: PRODUCT GALLERY */}

          <div>
            <ProductGallery
              images={images}
              productName={product.name}
            />
          </div>

          {/* RIGHT: PRODUCT INFORMATION */}

          <div className="flex flex-col justify-center">

            {/* Brand */}

            {product.brand && (
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#a18b6c]">
                {product.brand}
              </p>
            )}

            {/* Product Name */}

            <h1 className="text-3xl font-semibold leading-tight text-[#28231e] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {/* Category and Gender */}

            <div className="mt-5 flex flex-wrap gap-2">
              {product.category && (
                <span className="rounded-full bg-[#eee8df] px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#655541]">
                  {formatLabel(product.category)}
                </span>
              )}

              {product.gender && (
                <span className="rounded-full bg-[#eee8df] px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#655541]">
                  {formatLabel(product.gender)}
                </span>
              )}
            </div>

            {/* Price */}

            <div className="mt-8 border-y border-[#e7e0d6] py-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#928a80]">
                Our Price
              </p>

              <p className="mt-2 text-3xl font-bold text-[#514332]">
                {formatPrice(product.price)}
              </p>
            </div>

            {/* Short Description */}

            {product.shortDescription && (
              <div className="mt-8">
                <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#514332]">
                  Product Overview
                </h2>

                <p className="text-sm leading-8 text-[#777067]">
                  {product.shortDescription}
                </p>
              </div>
            )}

            {/* Full Description */}

            {product.fullDescription && (
              <div className="mt-7">
                <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#514332]">
                  About This Fragrance
                </h2>

                <div className="whitespace-pre-line text-sm leading-8 text-[#777067]">
                  {product.fullDescription}
                </div>
              </div>
            )}

            {/* Product Details */}

            <div className="mt-8 border-t border-[#e7e0d6] pt-6">
              <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#514332]">
                Product Information
              </h2>

              <div className="space-y-4 text-sm">
                {product.brand && (
                  <div className="flex justify-between gap-4 border-b border-[#eee8df] pb-3">
                    <span className="text-[#928a80]">Brand</span>
                    <span className="font-medium text-[#514332]">
                      {product.brand}
                    </span>
                  </div>
                )}

                {product.category && (
                  <div className="flex justify-between gap-4 border-b border-[#eee8df] pb-3">
                    <span className="text-[#928a80]">Category</span>
                    <span className="font-medium text-[#514332]">
                      {formatLabel(product.category)}
                    </span>
                  </div>
                )}

                {product.gender && (
                  <div className="flex justify-between gap-4 border-b border-[#eee8df] pb-3">
                    <span className="text-[#928a80]">Fragrance For</span>
                    <span className="font-medium text-[#514332]">
                      {formatLabel(product.gender)}
                    </span>
                  </div>
                )}

                <div className="flex justify-between gap-4 border-b border-[#eee8df] pb-3">
                  <span className="text-[#928a80]">Product Code</span>
                  <span className="font-medium text-[#514332]">
                    {product.slug}
                  </span>
                </div>
              </div>
            </div>

            {/* WHATSAPP ENQUIRY BUTTON */}

            <button
              type="button"
              onClick={handleWhatsAppEnquiry}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-sm bg-[#25D366] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition duration-300 hover:bg-[#1da851]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.99L0 24l6.23-1.63a11.9 11.9 0 0 0 5.85 1.53h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.49ZM12.09 21.88h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.6-.23-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.45 4.43-9.88 9.88-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.17.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.72.23 1.37.2 1.89.12.58-.09 1.75-.72 2-1.42.25-.7.25-1.3.17-1.42-.08-.13-.27-.2-.57-.35Z" />
              </svg>

              Enquire on WhatsApp
            </button>

            {/* BACK TO SHOP */}

            <Link
              href="/shop"
              className="mt-4 flex w-full items-center justify-center bg-[#30291f] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:bg-[#9a7950]"
            >
              Continue Shopping
            </Link>

          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}

      {relatedProducts.length > 0 && (
        <section className="border-t border-[#eae5dd] bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">

            <div className="mb-10 text-center">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a18b6c]">
                You May Also Like
              </p>

              <h2 className="text-3xl font-semibold text-[#28231e]">
                Related Fragrances
              </h2>

              <p className="mt-3 text-sm text-[#827b72]">
                Explore more fragrances from this category.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <RelatedProductCard
                  key={item._id || item.slug}
                  product={item}
                />
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/shop"
                className="inline-block border border-[#30291f] px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#30291f] transition hover:bg-[#30291f] hover:text-white"
              >
                View All Products
              </Link>
            </div>

          </div>
        </section>
      )}

    </main>
  );
}
