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
        throw new Error(
          data.message || "Unable to load products"
        );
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
    <section className="relative w-full bg-white px-5 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">

      <div className="mx-auto max-w-[1440px]">

        {/* ======================================
            CENTERED SECTION HEADER
            (Sepron "OUR BENEFITS" style)
        ====================================== */}

        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">

          <div className="mb-5 flex items-center justify-center gap-3">

            <span className="h-px w-8 bg-[#B8955B] sm:w-10" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#B8955B] sm:text-[11px]">
              Discover Our Collection
            </p>

            <span className="h-px w-8 bg-[#B8955B] sm:w-10" />

          </div>

          <h2 className="font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.025em] text-neutral-950">

            Latest{" "}

            <span className="italic text-neutral-500">
              Products
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-7 text-neutral-500 sm:text-base sm:leading-8">
            Explore our newest fragrance collection, carefully
            selected for your everyday elegance.
          </p>

        </div>

        {/* ======================================
            LOADING STATE
        ====================================== */}

        {loading && (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">

            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="animate-pulse">

                <div className="aspect-[4/5] w-full rounded-2xl bg-[#F5EFE3]" />

                <div className="pt-5">

                  <div className="h-2.5 w-1/3 bg-neutral-200" />

                  <div className="mt-3 h-5 w-2/3 bg-neutral-200" />

                  <div className="mt-3 h-3 w-full bg-neutral-200" />

                  <div className="mt-5 h-4 w-1/2 bg-neutral-200" />

                </div>

              </div>
            ))}

          </div>
        )}

        {/* ======================================
            ERROR STATE
        ====================================== */}

        {!loading && error && (
          <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-[#F8F5EF] px-6 py-16 text-center">

            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B8955B]">
              Something Went Wrong
            </p>

            <p className="max-w-sm text-sm leading-7 text-neutral-500">
              {error}
            </p>

            <button
              type="button"
              onClick={loadProducts}
              className="mt-7 rounded-full bg-neutral-950 px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#B8955B]"
            >
              Try Again
            </button>

          </div>
        )}

        {/* ======================================
            EMPTY STATE
        ====================================== */}

        {!loading && !error && products.length === 0 && (
          <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-[#F8F5EF] px-6 py-16 text-center">

            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B8955B]">
              Collection Coming Soon
            </p>

            <p className="max-w-sm text-sm leading-7 text-neutral-500">
              No products available at the moment.
            </p>

          </div>
        )}

        {/* ======================================
            PRODUCTS GRID
        ====================================== */}

        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7">

            {products.map((product) => {

              const image =
                product.mainImage ||
                product.images?.[0]?.url ||
                "";

              const isWishlisted = wishlist.includes(product._id);

              return (
                <article
                  key={product._id}
                  className="group flex flex-col"
                >

                  {/* IMAGE FRAME */}

                  <div className="relative overflow-hidden rounded-2xl bg-[#F5EFE3]">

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
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.2em] text-neutral-400">
                          No Image
                        </div>
                      )}
                    </Link>

                    {/* NEW ARRIVAL */}

                    <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-neutral-800 backdrop-blur-sm">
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
                      className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-neutral-700 transition-colors duration-200 hover:bg-white hover:text-[#B8955B]"
                    >
                      <Heart
                        size={15}
                        strokeWidth={1.7}
                        className={
                          isWishlisted
                            ? "fill-[#B8955B] text-[#B8955B]"
                            : ""
                        }
                      />
                    </button>

                  </div>

                  {/* DETAILS */}

                  <div className="flex flex-1 flex-col pt-5">

                    {product.brand && (
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B8955B]">
                        {product.brand}
                      </p>
                    )}

                    <Link href={`/products/${product.slug}`}>
                      <h3 className="font-serif text-lg leading-snug text-neutral-950 transition-colors duration-200 group-hover:text-[#B8955B]">
                        {product.name}
                      </h3>
                    </Link>

                    {product.shortDescription && (
                      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-neutral-500">
                        {product.shortDescription}
                      </p>
                    )}

                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">

                      <p className="text-[15px] font-medium text-neutral-950">
                        {formatPrice(product.price)}
                      </p>

                      <Link
                        href={`/products/${product.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-600 transition-colors duration-200 hover:text-[#B8955B]"
                      >
                        View

                        <span className="inline-block transition-transform duration-200 group-hover/link:translate-x-1">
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

        <div className="mt-16 flex justify-center sm:mt-20">

          <Link
            href="/shop"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-neutral-950 px-10 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#B8955B] sm:text-[11px]"
          >
            View All Products

            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

        </div>

      </div>
    </section>
  );
};

export default LatestProducts;