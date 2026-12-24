
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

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
  // Fetch product data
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
  // Product images
  // ---------------------------------------------

  const images = useMemo(
    () => (product ? getProductImages(product) : []),
    [product]
  );

  // ---------------------------------------------
  // Related products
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

      {/* =========================================
          BREADCRUMB
      ========================================== */}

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

      {/* =========================================
          MAIN PRODUCT SECTION
      ========================================== */}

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

            {/* Back to Shop */}
            <Link
              href="/shop"
              className="mt-8 flex w-full items-center justify-center bg-[#30291f] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:bg-[#9a7950]"
            >
              Continue Shopping
            </Link>

          </div>
        </div>
      </section>

      {/* =========================================
          RELATED PRODUCTS
      ========================================== */}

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
