"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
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
// CUSTOM WHATSAPP SVG ICON
// =============================================

const WhatsAppIcon = ({ size = 17 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

// =============================================
// IMAGE GALLERY (KORAVALAB STYLE)
// =============================================

function ProductGallery({ images, productName }) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [images]);

  const currentImage = images[activeImage];

  return (
    <div className="w-full">
      {/* MAIN IMAGE FRAME */}
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border border-[#EFECE6] bg-[#F3F1ED]">
        {currentImage ? (
          <img
            src={currentImage}
            alt={productName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-center text-[#8A8680]">
            <p className="text-sm">Product image not available</p>
          </div>
        )}
      </div>

      {/* THUMBNAILS (2-COL LARGE TILES LIKE REFERENCE) */}
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-2 gap-3">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={activeImage === index}
              className={`aspect-square overflow-hidden rounded-xl border-2 bg-[#F3F1ED] transition ${
                activeImage === index
                  ? "border-[#1A1A1A]"
                  : "border-transparent hover:border-[#C9C3B8]"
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
      className="group flex flex-col overflow-hidden rounded-xl border border-[#EFECE6] bg-white transition-colors duration-200 hover:border-[#C9C3B8]"
    >
      <div className="aspect-[4/5] overflow-hidden bg-[#F3F1ED]">
        {images[0] ? (
          <img
            src={images[0]}
            alt={product.name || "Fragrance"}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.14em] text-[#8A8680]">
            No image
          </div>
        )}
      </div>

      <div className="p-4">
        {product.brand && (
          <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#6F6C66]">
            {product.brand}
          </p>
        )}

        <h3 className="line-clamp-1 text-[15px] font-semibold text-[#1A1A1A]">
          {product.name}
        </h3>

        <p className="mt-1.5 text-[15px] font-semibold text-[#1A1A1A]">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  );
}

// =============================================
// MAIN PRODUCT DETAIL CLIENT
// =============================================

export default function ProductDetailsClient({ slug }) {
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

    const whatsappLink = generateWhatsAppLink(product, productUrl);

    window.open(whatsappLink, "_blank", "noopener,noreferrer");
  }, [product]);

  // =============================================
  // LOADING STATE
  // =============================================

  if (loading) {
    return (
      <main className="min-h-screen bg-white px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px] animate-pulse">
          <div className="h-4 w-48 rounded bg-[#EFECE6]" />

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT SKELETON */}
            <div className="order-2 space-y-5 lg:order-1 lg:col-span-7">
              <div className="h-9 w-2/3 rounded bg-[#EFECE6]" />
              <div className="h-4 w-1/3 rounded bg-[#EFECE6]" />
              <div className="h-20 w-full rounded bg-[#FAF9F7]" />
              <div className="h-32 w-full rounded-xl bg-[#F3F1ED]" />
              <div className="h-24 w-full rounded-xl bg-[#FAF9F7]" />
              <div className="h-12 w-full rounded-lg bg-[#EFECE6]" />
            </div>

            {/* RIGHT SKELETON */}
            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="aspect-[4/5] w-full rounded-2xl bg-[#F3F1ED]" />
              <div className="mt-3 grid grid-cols-2 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-xl bg-[#F3F1ED]"
                  />
                ))}
              </div>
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
      <main className="flex min-h-[70vh] items-center justify-center bg-white px-6">
        <div className="mx-auto max-w-md rounded-2xl border border-[#E5E0D8] bg-[#FAF9F7] px-8 py-12 text-center">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#6F6C66]">
            Khaas Fragrance
          </p>

          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-[#1A1A1A]">
            {error === "Product not found."
              ? "Product Not Found"
              : "Something Went Wrong"}
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#6F6C66]">{error}</p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-lg bg-[#1A1A1A] px-6 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#333333]"
            >
              Back to Shop
            </Link>

            <button
              type="button"
              onClick={loadProduct}
              className="rounded-lg border border-[#E5E0D8] bg-white px-6 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:bg-[#F3F1ED]"
            >
              Try Again
            </button>
          </div>
        </div>
      </main>
    );
  }

  // =============================================
  // SPEC ROWS (REFERENCE DIAMOND BULLETS)
  // =============================================

  const specs = [
    product.brand && { label: "Brand", value: product.brand },
    product.category && {
      label: "Category",
      value: formatLabel(product.category),
    },
    product.gender && {
      label: "Fragrance For",
      value: formatLabel(product.gender),
    },
    { label: "Product Code", value: product.slug },
    { label: "Authenticity", value: "100% Original · Sealed" },
    { label: "Delivery", value: "Ships tracked in 2–3 days" },
  ].filter(Boolean);

  // =============================================
  // PRODUCT DETAIL UI
  // =============================================

  return (
    <main className="min-h-screen bg-white text-[#1A1A1A]">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .pd-fade { animation: fadeUp 0.6s ease-out both; }
        .pd-d1 { animation-delay: 0.06s; }
        .pd-d2 { animation-delay: 0.16s; }
      `}</style>

      {/* BREADCRUMB */}
      <div className="border-b border-[#EFECE6] bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-4 sm:px-8 lg:px-12">
          <nav className="flex flex-wrap items-center gap-2 text-[12px] text-[#6F6C66]">
            <Link href="/" className="transition-colors hover:text-[#1A1A1A]">
              Home
            </Link>
            <span className="text-[#C9C3B8]">/</span>
            <Link href="/shop" className="transition-colors hover:text-[#1A1A1A]">
              Shop
            </Link>
            <span className="text-[#C9C3B8]">/</span>
            <span className="truncate font-medium text-[#1A1A1A]">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* MAIN PRODUCT SECTION */}
      <section className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ======================================
              LEFT: PRODUCT DETAILS (7 cols)
          ====================================== */}
          <div className="pd-fade pd-d1 order-2 lg:order-1 lg:col-span-7">
            {/* Brand eyebrow */}
            {product.brand && (
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.24em] text-[#6F6C66]">
                {product.brand}
              </p>
            )}

            {/* Title row: Title + dark pill badge + price right */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-[clamp(1.65rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-[#1A1A1A]">
                  {product.name}
                </h1>

                <span className="rounded-md bg-[#1F1F1F] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                  {product.category ? formatLabel(product.category) : "Original"}
                </span>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-[22px] font-semibold leading-none tracking-tight text-[#1A1A1A] sm:text-[24px]">
                  {formatPrice(product.price)}
                </p>
                <p className="mt-1.5 text-[11px] text-[#8A8680]">
                  Inclusive of all taxes
                </p>
              </div>
            </div>

            {/* Short description */}
            {product.shortDescription && (
              <p className="mt-4 max-w-2xl text-[14px] leading-7 text-[#3A3835]">
                {product.shortDescription}
              </p>
            )}

            {/* SPECS — diamond bullet list (reference style) */}
            <ul className="mt-6 divide-y divide-[#EFECE6] border-y border-[#EFECE6]">
              {specs.map((spec) => (
                <li
                  key={spec.label}
                  className="flex items-start gap-3 py-3 text-[14px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-[#1A1A1A]"
                  />
                  <span>
                    <span className="font-medium text-[#1A1A1A]">
                      {spec.label}
                    </span>{" "}
                    <span className="text-[#6F6C66]">— {spec.value}</span>
                  </span>
                </li>
              ))}
            </ul>

            {/* Full description */}
            {product.fullDescription && (
              <div className="mt-6">
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#1A1A1A]">
                  About This Fragrance
                </h2>
                <p className="mt-2 max-w-2xl whitespace-pre-line text-[14px] leading-7 text-[#6F6C66]">
                  {product.fullDescription}
                </p>
              </div>
            )}

            {/* SELECTED OPTION CARD (Reference FULL BOTTLE box) */}
            <div className="mt-7 rounded-xl border-2 border-[#1A1A1A] bg-white p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  {/* Selected radio */}
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border-2 border-[#1A1A1A]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#1A1A1A]" />
                  </span>

                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1A1A1A]">
                      {product.category
                        ? `${formatLabel(product.category)} Bottle`
                        : "Full Bottle"}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#6F6C66]">
                      {formatLabel(product.gender || "Unisex")} ·{" "}
                      {product.brand || "Khaas Fragrance"}
                    </p>

                    <ul className="mt-2 space-y-1 text-[12px] text-[#6F6C66]">
                      <li>✦ Lowest price guaranteed</li>
                      <li>✦ Authenticity guaranteed</li>
                    </ul>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[16px] font-semibold text-[#1A1A1A]">
                    {formatPrice(product.price)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#8A8680]">
                    Inclusive of taxes
                  </p>
                </div>
              </div>
            </div>

            {/* PRIMARY CTA — BIG BLACK BUTTON (Reference ADD TO BAG) */}
            <button
              type="button"
              onClick={handleWhatsAppEnquiry}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-[#1A1A1A] px-6 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-[#333333]"
            >
              <WhatsAppIcon size={17} />
              Enquire on WhatsApp · {formatPrice(product.price)}
            </button>

            {/* TRACKING TEXT (Reference bottom caption) */}
            <p className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A8680]">
              Ships tracked in 2–3 days · Buyer protection on every order
            </p>

            {/* Continue Shopping subtle link */}
            <div className="mt-5 text-center">
              <Link
                href="/shop"
                className="text-[12px] font-medium text-[#6F6C66] underline decoration-[#C9C3B8] underline-offset-4 transition-colors hover:text-[#1A1A1A] hover:decoration-[#1A1A1A]"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* ======================================
              RIGHT: GALLERY (5 cols)
          ====================================== */}
          <div className="pd-fade pd-d2 order-1 lg:order-2 lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <ProductGallery images={images} productName={product.name} />
            </div>
          </div>
        </div>
      </section>

      {/* ======================================
          RELATED PRODUCTS
      ====================================== */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#EFECE6] bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            {/* Header row (consistent with LatestProducts) */}
            <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-[#EFECE6] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6F6C66]">
                  You May Also Like
                </p>
                <h2 className="mt-2 text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-[#1A1A1A]">
                  Related Fragrances
                </h2>
              </div>

              <p className="max-w-md text-[14px] leading-6 text-[#6F6C66]">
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
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1A1A1A] px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#333333]"
              >
                View All Products
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}