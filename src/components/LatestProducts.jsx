"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";

const LatestProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [wishlist, setWishlist] = useState([]);

  // ======================================
  // FETCH LATEST PRODUCTS
  // ======================================
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/products", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load products");
      }

      setProducts((data.products || []).slice(0, 4));
    } catch (err) {
      console.error("Latest Products Error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // ======================================
  // HELPERS
  // ======================================
  const formatPrice = (price) =>
    `Rs. ${Number(price).toLocaleString("en-PK")}`;

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // ======================================
  // UI
  // ======================================
  return (
    <section className="relative w-full bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      {/* Simple fade-up animation */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .lp-fade { animation: fadeUp 0.6s ease-out both; }
      `}</style>

      <div className="mx-auto max-w-[1440px]">
        {/* ======================================
            CLEAN SECTION HEADER
        ====================================== */}
        <div className="lp-fade mb-12 flex flex-col items-start justify-between gap-4 border-b border-[#EFECE6] pb-6 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6F6C66]">
              Discover Our Collection
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-tight tracking-[-0.025em] text-[#1A1A1A]">
              Latest Products
            </h2>
          </div>

          <p className="max-w-md text-[14px] leading-6 text-[#6F6C66]">
            Explore our newest fragrance collection, carefully selected for
            your everyday elegance.
          </p>
        </div>

        {/* ======================================
            LOADING STATE (WARM NEUTRAL SKELETON)
        ====================================== */}
        {loading && (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="aspect-[4/5] w-full rounded-xl bg-[#F3F1ED]" />

                <div className="pt-4">
                  <div className="h-2.5 w-1/3 rounded bg-[#E5E0D8]" />
                  <div className="mt-2.5 h-4 w-2/3 rounded bg-[#E5E0D8]" />
                  <div className="mt-2.5 h-3 w-full rounded bg-[#EFECE6]" />
                  <div className="mt-4 h-4 w-1/2 rounded bg-[#E5E0D8]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ======================================
            ERROR STATE
        ====================================== */}
        {!loading && error && (
          <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-xl border border-[#E5E0D8] bg-[#FAF9F7] px-6 py-14 text-center">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1A1A1A]">
              Something Went Wrong
            </p>
            <p className="max-w-sm text-sm leading-6 text-[#6F6C66]">
              {error}
            </p>
            <button
              type="button"
              onClick={loadProducts}
              className="mt-6 rounded-lg bg-[#1A1A1A] px-6 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#333333]"
            >
              Try Again
            </button>
          </div>
        )}

        {/* ======================================
            EMPTY STATE
        ====================================== */}
        {!loading && !error && products.length === 0 && (
          <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-xl border border-[#E5E0D8] bg-[#FAF9F7] px-6 py-14 text-center">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1A1A1A]">
              Collection Coming Soon
            </p>
            <p className="max-w-sm text-sm leading-6 text-[#6F6C66]">
              No products available at the moment.
            </p>
          </div>
        )}

        {/* ======================================
            PRODUCTS GRID
        ====================================== */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => {
              const image =
                product.mainImage || product.images?.[0]?.url || "";
              const isWishlisted = wishlist.includes(product._id);

              return (
                <article
                  key={product._id}
                  style={{ animationDelay: `${index * 70}ms` }}
                  className="lp-fade group flex flex-col"
                >
                  {/* IMAGE FRAME (KORAVALAB WARM STONE BG) */}
                  <div className="relative overflow-hidden rounded-xl border border-[#EFECE6] bg-[#F3F1ED]">
                    <Link
                      href={`/products/${product.slug}`}
                      className="block aspect-[4/5] w-full"
                      aria-label={product.name}
                    >
                      {image ? (
                        <img
                          src={image}
                          alt={product.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.16em] text-[#8A8680]">
                          No Image
                        </div>
                      )}
                    </Link>

                    {/* NEW PILL (KORAVALAB DARK BADGE STYLE) */}
                    <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-md bg-[#1F1F1F] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                      New
                    </span>

                    {/* WISHLIST */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product._id)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      aria-pressed={isWishlisted}
                      className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-[#E5E0D8] bg-white/95 text-[#1A1A1A] transition-colors hover:bg-white"
                    >
                      <Heart
                        size={15}
                        strokeWidth={1.7}
                        className={
                          isWishlisted
                            ? "fill-[#1A1A1A] text-[#1A1A1A]"
                            : ""
                        }
                      />
                    </button>
                  </div>

                  {/* DETAILS */}
                  <div className="flex flex-1 flex-col pt-4">
                    {product.brand && (
                      <p className="mb-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#6F6C66]">
                        {product.brand}
                      </p>
                    )}

                    <Link href={`/products/${product.slug}`}>
                      <h3 className="text-[16px] font-semibold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#4A4742]">
                        {product.name}
                      </h3>
                    </Link>

                    {product.shortDescription && (
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-6 text-[#6F6C66]">
                        {product.shortDescription}
                      </p>
                    )}

                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                      <p className="text-[15px] font-semibold text-[#1A1A1A]">
                        {formatPrice(product.price)}
                      </p>

                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6F6C66] transition-colors hover:text-[#1A1A1A]"
                      >
                        View
                        <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* ======================================
            BOTTOM CTA
        ====================================== */}
        <div className="mt-14 flex justify-center sm:mt-16">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#1A1A1A] px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#333333]"
          >
            View All Products
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestProducts;