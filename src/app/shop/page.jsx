"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Users,
  Compass,
  Heart,
  Check,
} from "lucide-react";

// =====================================================
// HELPER FUNCTIONS (unchanged logic)
// =====================================================

function extractProducts(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.products)) return data.products;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.products)) return data.data.products;
  if (Array.isArray(data?.result?.products)) return data.result.products;
  return [];
}

function getProductImage(product) {
  if (typeof product?.mainImage === "string" && product.mainImage.trim()) {
    return product.mainImage;
  }
  if (product?.mainImage?.url) return product.mainImage.url;
  if (Array.isArray(product?.images) && product.images.length > 0) {
    const first = product.images[0];
    if (typeof first === "string") return first;
    if (first?.url) return first.url;
  }
  return "";
}

function formatPrice(price) {
  const numeric = Number(price);
  if (!Number.isFinite(numeric)) return "Price unavailable";
  return `Rs. ${numeric.toLocaleString("en-PK", { maximumFractionDigits: 2 })}`;
}

function formatLabel(value) {
  if (!value) return "";
  return String(value)
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

// =====================================================
// IMAGE PLACEHOLDER
// =====================================================

function ImagePlaceholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F5EFE3] text-neutral-400">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="36"
        height="36"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.18em]">
        Image Coming Soon
      </span>
    </div>
  );
}

// =====================================================
// PRODUCT CARD (matches LatestProducts style)
// =====================================================

function ProductCard({ product, isWishlisted, onToggleWishlist }) {
  const image = getProductImage(product);
  const productUrl = product.slug ? `/products/${product.slug}` : "/shop";
  const productId = product._id || product.id || product.slug;

  return (
    <article className="group flex flex-col">

      {/* IMAGE FRAME */}

      <div className="relative overflow-hidden rounded-2xl bg-[#F5EFE3]">

        <Link
          href={productUrl}
          className="block aspect-[4/5] w-full"
          aria-label={`View ${product.name || "product"}`}
        >
          {image ? (
            <img
              src={image}
              alt={product.name || "Khaas Fragrance product"}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <ImagePlaceholder />
          )}
        </Link>

        {/* CATEGORY PILL */}

        {product.category && (
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-neutral-800 backdrop-blur-sm">
            {formatLabel(product.category)}
          </span>
        )}

        {/* WISHLIST */}

        {onToggleWishlist && productId && (
          <button
            type="button"
            onClick={() => onToggleWishlist(productId)}
            aria-label={
              isWishlisted
                ? `Remove ${product.name || "product"} from wishlist`
                : `Add ${product.name || "product"} to wishlist`
            }
            aria-pressed={isWishlisted}
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-neutral-700 transition-colors duration-200 hover:bg-white hover:text-[#B8955B]"
          >
            <Heart
              size={15}
              strokeWidth={1.7}
              className={isWishlisted ? "fill-[#B8955B] text-[#B8955B]" : ""}
            />
          </button>
        )}

      </div>

      {/* DETAILS */}

      <div className="flex flex-1 flex-col pt-5">

        {product.brand && (
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B8955B]">
            {product.brand}
          </p>
        )}

        <Link href={productUrl}>
          <h3 className="font-serif text-lg leading-snug text-neutral-950 transition-colors duration-200 group-hover:text-[#B8955B]">
            {product.name || "Unnamed Fragrance"}
          </h3>
        </Link>

        {product.shortDescription ? (
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-neutral-500">
            {product.shortDescription}
          </p>
        ) : (
          <p className="mt-2 min-h-[2.5rem] text-[13px] leading-relaxed text-neutral-400">
            Discover this beautiful fragrance.
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">

          <div>
            {product.gender && (
              <p className="mb-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                For {formatLabel(product.gender)}
              </p>
            )}

            <p className="text-[15px] font-medium text-neutral-950">
              {formatPrice(product.price)}
            </p>
          </div>

          <Link
            href={productUrl}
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
}

// =====================================================
// PRODUCT SKELETON
// =====================================================

function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] w-full rounded-2xl bg-[#F5EFE3]" />
      <div className="pt-5">
        <div className="h-2.5 w-1/3 bg-neutral-200" />
        <div className="mt-3 h-5 w-2/3 bg-neutral-200" />
        <div className="mt-3 h-3 w-full bg-neutral-200" />
        <div className="mt-5 h-4 w-1/2 bg-neutral-200" />
      </div>
    </div>
  );
}

// =====================================================
// FILTER SIDEBAR
// =====================================================

function FilterSidebar({
  products,
  categories,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedGender,
  setSelectedGender,
  maxProductPrice,
  activePriceLimit,
  setMaxPriceFilter,
  clearFilters,
  activeFilterCount,
}) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  return (
    <aside className="h-fit rounded-2xl border border-neutral-200 bg-white lg:sticky lg:top-28">

      {/* HEADER */}

      <div className="flex items-center justify-between border-b border-neutral-200 p-5">

        <div className="flex items-center gap-3">

          <div className="grid h-9 w-9 place-items-center rounded-full bg-[#F5EFE3] text-[#B8955B]">
            <SlidersHorizontal size={16} strokeWidth={1.6} />
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-950">
              Filters
            </h3>
            <p className="mt-0.5 text-[10px] text-neutral-500">
              Refine your selection
            </p>
          </div>

        </div>

        <div className="flex items-center gap-2">

          {activeFilterCount > 0 && (
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-neutral-950 px-2 text-[10px] font-semibold text-white">
              {activeFilterCount}
            </span>
          )}

          <button
            type="button"
            onClick={clearFilters}
            className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8955B] transition-colors hover:text-neutral-950 sm:block"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            aria-label={mobileFiltersOpen ? "Hide filters" : "Show filters"}
            aria-expanded={mobileFiltersOpen}
            className="grid h-8 w-8 place-items-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-100 lg:hidden"
          >
            <ChevronDown
              size={16}
              className={`transition-transform duration-300 ${
                mobileFiltersOpen ? "rotate-180" : ""
              }`}
            />
          </button>

        </div>

      </div>

      {/* CONTENT */}

      <div className={`${mobileFiltersOpen ? "block" : "hidden"} lg:block`}>
        <div className="space-y-7 p-5">

          {/* SEARCH */}

          <div>

            <label
              htmlFor="shop-search"
              className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-700"
            >
              Search Products
            </label>

            <div className="relative">
              <input
                id="shop-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find your fragrance..."
                className="h-11 w-full rounded-xl border border-neutral-200 bg-white pl-4 pr-10 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-[#B8955B] focus:ring-4 focus:ring-[#B8955B]/15"
              />

              <Search
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
              />
            </div>

          </div>

          <div className="h-px bg-neutral-200" />

          {/* CATEGORIES */}

          <div>

            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-700">
                Categories
              </h4>
              <span className="text-[10px] text-neutral-400">
                {categories.length}
              </span>
            </div>

            <div className="space-y-2.5">

              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={`flex w-full items-center justify-between text-left text-[13px] transition-colors ${
                  selectedCategory === "All"
                    ? "font-semibold text-[#B8955B]"
                    : "text-neutral-600 hover:text-neutral-950"
                }`}
              >
                <span>All Categories</span>
                {selectedCategory === "All" && (
                  <Check size={14} strokeWidth={2} />
                )}
              </button>

              {categories.map((category) => {
                const count = products.filter(
                  (p) =>
                    String(p.category || "").toLowerCase() ===
                    category.toLowerCase()
                ).length;

                const isSelected = selectedCategory === category;

                return (
                  <button
                    type="button"
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`flex w-full items-center justify-between text-left text-[13px] transition-colors ${
                      isSelected
                        ? "font-semibold text-[#B8955B]"
                        : "text-neutral-600 hover:text-neutral-950"
                    }`}
                  >
                    <span>{formatLabel(category)}</span>
                    <span className="flex items-center gap-2">
                      <span className="text-[10px] text-neutral-400">
                        {count}
                      </span>
                      {isSelected && <Check size={14} strokeWidth={2} />}
                    </span>
                  </button>
                );
              })}

              {categories.length === 0 && (
                <p className="text-xs text-neutral-400">
                  No categories available.
                </p>
              )}

            </div>

          </div>

          <div className="h-px bg-neutral-200" />

          {/* GENDER */}

          <div>

            <h4 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-700">
              Fragrance For
            </h4>

            <div className="space-y-2.5">
              {["All", "Men", "Women", "Unisex"].map((gender) => {
                const isSelected = selectedGender === gender;

                return (
                  <button
                    type="button"
                    key={gender}
                    onClick={() => setSelectedGender(gender)}
                    className={`flex w-full items-center justify-between text-left text-[13px] transition-colors ${
                      isSelected
                        ? "font-semibold text-[#B8955B]"
                        : "text-neutral-600 hover:text-neutral-950"
                    }`}
                  >
                    <span>
                      {gender === "All" ? "All Fragrances" : gender}
                    </span>
                    {isSelected && <Check size={14} strokeWidth={2} />}
                  </button>
                );
              })}
            </div>

          </div>

          <div className="h-px bg-neutral-200" />

          {/* PRICE */}

          <div>

            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-700">
                Maximum Price
              </h4>

              <button
                type="button"
                onClick={() => setMaxPriceFilter(null)}
                className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B8955B] transition-colors hover:text-neutral-950"
              >
                Reset
              </button>
            </div>

            {maxProductPrice > 0 ? (
              <>
                <input
                  type="range"
                  min="0"
                  max={maxProductPrice}
                  step={Math.max(1, Math.ceil(maxProductPrice / 100))}
                  value={activePriceLimit}
                  onChange={(e) =>
                    setMaxPriceFilter(Number(e.target.value))
                  }
                  aria-label="Maximum product price"
                  className="w-full cursor-pointer accent-[#B8955B]"
                />

                <div className="mt-3 flex items-center justify-between text-[11px]">
                  <span className="text-neutral-400">Rs. 0</span>
                  <span className="font-semibold text-neutral-950">
                    Up to {formatPrice(activePriceLimit)}
                  </span>
                </div>
              </>
            ) : (
              <p className="text-xs text-neutral-400">
                Price filter will be available when products are loaded.
              </p>
            )}

          </div>

          {/* MOBILE CLEAR */}

          <button
            type="button"
            onClick={() => {
              clearFilters();
              setMobileFiltersOpen(false);
            }}
            className="w-full rounded-full border border-neutral-300 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-800 transition-colors duration-200 hover:border-neutral-950 sm:hidden"
          >
            Clear All Filters
          </button>

        </div>
      </div>

    </aside>
  );
}

// =====================================================
// EMPTY STATE
// =====================================================

function EmptyState({ hasProducts, onClear }) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-[#F8F5EF] px-6 py-16 text-center">

      <div className="grid h-14 w-14 place-items-center rounded-full bg-[#F5EFE3] text-[#B8955B]">
        <Search size={22} strokeWidth={1.6} />
      </div>

      <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B8955B]">
        {hasProducts ? "No Results" : "Coming Soon"}
      </p>

      <h3 className="mt-3 font-serif text-2xl font-medium text-neutral-950">
        {hasProducts
          ? "No Matching Fragrances"
          : "Collection Coming Soon"}
      </h3>

      <p className="mt-3 max-w-md text-sm leading-7 text-neutral-500">
        {hasProducts
          ? "We couldn't find products matching your selected filters. Try changing your search or filters."
          : "Our fragrance collection will appear here once products are added."}
      </p>

      {hasProducts && (
        <button
          type="button"
          onClick={onClear}
          className="mt-7 rounded-full bg-neutral-950 px-7 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[#B8955B]"
        >
          Clear Filters
        </button>
      )}

    </div>
  );
}

// =====================================================
// BENEFITS
// =====================================================

const benefits = [
  {
    icon: Sparkles,
    title: "Curated Collection",
    caption: "Discover unique fragrances",
  },
  {
    icon: Users,
    title: "Men · Women · Unisex",
    caption: "Explore different fragrance styles",
  },
  {
    icon: Compass,
    title: "Find Your Scent",
    caption: "Choose your signature fragrance",
  },
];

// =====================================================
// MAIN SHOP PAGE
// =====================================================

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedGender, setSelectedGender] = useState("All");
  const [maxPriceFilter, setMaxPriceFilter] = useState(null);

  const [sortBy, setSortBy] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(9);

  const [wishlist, setWishlist] = useState([]);

  // =====================================================
  // FETCH PRODUCTS (unchanged)
  // =====================================================

  const loadProducts = useCallback(async () => {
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

      setProducts(extractProducts(data));
    } catch (err) {
      console.error("Shop products error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading products."
      );
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    setVisibleCount(9);
  }, [
    searchQuery,
    selectedCategory,
    selectedGender,
    maxPriceFilter,
    sortBy,
  ]);

  // =====================================================
  // DERIVED DATA (unchanged)
  // =====================================================

  const categories = useMemo(() => {
    const list = products
      .map((p) => p.category)
      .filter(Boolean)
      .map((c) => String(c).trim())
      .filter(Boolean);
    return [...new Set(list)].sort((a, b) => a.localeCompare(b));
  }, [products]);

  const maxProductPrice = useMemo(() => {
    const prices = products
      .map((p) => Number(p.price))
      .filter((p) => Number.isFinite(p) && p >= 0);
    return prices.length > 0 ? Math.max(...prices) : 0;
  }, [products]);

  const activePriceLimit =
    maxPriceFilter === null
      ? maxProductPrice
      : Math.min(maxPriceFilter, maxProductPrice);

  const activeFilterCount = [
    Boolean(searchQuery.trim()),
    selectedCategory !== "All",
    selectedGender !== "All",
    maxPriceFilter !== null,
  ].filter(Boolean).length;

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((p) => {
        const text = [
          p.name,
          p.brand,
          p.category,
          p.gender,
          p.shortDescription,
          p.fullDescription,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return text.includes(q);
      });
    }

    if (selectedCategory !== "All") {
      result = result.filter(
        (p) =>
          String(p.category || "").toLowerCase() ===
          selectedCategory.toLowerCase()
      );
    }

    if (selectedGender !== "All") {
      result = result.filter(
        (p) =>
          String(p.gender || "").toLowerCase() ===
          selectedGender.toLowerCase()
      );
    }

    result = result.filter((p) => {
      const price = Number(p.price);
      return Number.isFinite(price) && price <= activePriceLimit;
    });

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case "price-high":
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case "name":
        result.sort((a, b) =>
          String(a.name || "").localeCompare(String(b.name || ""))
        );
        break;
      case "oldest":
        result.sort(
          (a, b) =>
            new Date(a.createdAt || 0).getTime() -
            new Date(b.createdAt || 0).getTime()
        );
        break;
      case "newest":
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt || 0).getTime() -
            new Date(a.createdAt || 0).getTime()
        );
        break;
    }

    return result;
  }, [
    products,
    searchQuery,
    selectedCategory,
    selectedGender,
    activePriceLimit,
    sortBy,
  ]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  // =====================================================
  // HELPERS
  // =====================================================

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedGender("All");
    setMaxPriceFilter(null);
    setSortBy("newest");
    setVisibleCount(9);
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <main className="min-h-screen bg-white text-neutral-950">

      {/* =================================================
          HERO — clean cream (matches main Hero)
      ================================================== */}

      <section className="relative w-full overflow-hidden bg-[#F8F5EF]">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[520px] w-[520px] rounded-full bg-[#B8955B]/[0.07] blur-[140px] sm:h-[640px] sm:w-[640px]" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
          <div className="mx-auto max-w-3xl text-center">

            <div className="hero-reveal hero-delay-1 flex items-center justify-center gap-4">
              <span className="h-px w-8 bg-[#B8955B] sm:w-10" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#B8955B] sm:text-[11px]">
                The Khaas Collection
              </p>
              <span className="h-px w-8 bg-[#B8955B] sm:w-10" />
            </div>

            <h1 className="hero-reveal hero-delay-2 mt-6 text-balance font-serif text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.025em] text-neutral-950 sm:mt-8">
              Discover Your
              <span className="mt-1 block italic text-neutral-500">
                Signature Scent.
              </span>
            </h1>

            <div className="hero-divider mx-auto my-6 h-px w-16 bg-neutral-300 sm:my-8 sm:w-20" />

            <p className="hero-reveal hero-delay-3 mx-auto max-w-xl text-sm font-light leading-7 text-neutral-500 sm:text-base sm:leading-8">
              A fragrance is more than a scent. It is an expression of
              personality, elegance and individuality. Explore our
              collection and discover the fragrance that feels uniquely
              yours.
            </p>

            <div className="hero-reveal hero-delay-4 mt-10 flex flex-wrap items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500 sm:gap-4">
              <span>Timeless Elegance</span>
              <span className="h-1 w-1 rounded-full bg-[#B8955B]" />
              <span>Distinctive Character</span>
              <span className="h-1 w-1 rounded-full bg-[#B8955B]" />
              <span>Made To Be Remembered</span>
            </div>

          </div>
        </div>
      </section>

      {/* =================================================
          BENEFITS STRIP
      ================================================== */}

      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-neutral-200 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-10 lg:px-16">

          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="flex items-center justify-center gap-4 py-8"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#F5EFE3] text-[#B8955B]">
                  <Icon size={18} strokeWidth={1.6} />
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-950">
                    {b.title}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-neutral-500">
                    {b.caption}
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* =================================================
          SHOP CONTENT
      ================================================== */}

      <section
        id="collection"
        className="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-16 sm:px-10 lg:px-16 lg:py-20"
      >

        {/* HEADER */}

        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-neutral-200 pb-8 sm:flex-row sm:items-end">

          <div>

            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B8955B]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#B8955B] sm:text-[11px]">
                Discover Something Special
              </p>
            </div>

            <h2 className="text-balance font-serif text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium leading-[1.05] tracking-[-0.02em] text-neutral-950">
              All
              <span className="ml-2 italic text-neutral-500">
                Fragrances
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm font-light leading-7 text-neutral-500">
              Browse our available collection and find a fragrance that
              matches your personality.
            </p>

          </div>

          {!loading && !error && (
            <div className="flex items-center gap-3 self-start rounded-full border border-neutral-200 bg-white px-4 py-2 sm:self-auto">
              <span className="font-serif text-lg font-medium text-neutral-950">
                {filteredProducts.length}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                {filteredProducts.length === 1 ? "Fragrance" : "Fragrances"}
              </span>
            </div>
          )}

        </div>

        {/* SIDEBAR + GRID */}

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">

          <FilterSidebar
            products={products}
            categories={categories}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedGender={selectedGender}
            setSelectedGender={setSelectedGender}
            maxProductPrice={maxProductPrice}
            activePriceLimit={activePriceLimit}
            setMaxPriceFilter={setMaxPriceFilter}
            clearFilters={clearFilters}
            activeFilterCount={activeFilterCount}
          />

          <div className="min-w-0">

            {/* TOOLBAR */}

            <div className="mb-5 flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 sm:flex-row sm:items-center">

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-700">
                  {loading
                    ? "Loading your collection..."
                    : `Showing ${visibleProducts.length} of ${filteredProducts.length} fragrances`}
                </p>

                {!loading && (
                  <p className="mt-1 text-[11px] text-neutral-500">
                    Explore and discover your next signature scent.
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">

                <label
                  htmlFor="sort-products"
                  className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500"
                >
                  Sort By
                </label>

                <div className="relative min-w-0 flex-1 sm:flex-none">
                  <select
                    id="sort-products"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="h-10 w-full appearance-none rounded-xl border border-neutral-200 bg-white pl-3.5 pr-9 text-sm text-neutral-900 outline-none transition focus:border-[#B8955B] focus:ring-4 focus:ring-[#B8955B]/15 sm:min-w-[175px]"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                  />
                </div>

              </div>

            </div>

            {/* ACTIVE FILTERS */}

            {!loading && !error && activeFilterCount > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">

                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  Active:
                </span>

                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-700 transition-colors hover:border-[#B8955B] hover:text-[#B8955B]"
                  >
                    Search: {searchQuery}
                    <X size={12} />
                  </button>
                )}

                {selectedCategory !== "All" && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("All")}
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-700 transition-colors hover:border-[#B8955B] hover:text-[#B8955B]"
                  >
                    {formatLabel(selectedCategory)}
                    <X size={12} />
                  </button>
                )}

                {selectedGender !== "All" && (
                  <button
                    type="button"
                    onClick={() => setSelectedGender("All")}
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-700 transition-colors hover:border-[#B8955B] hover:text-[#B8955B]"
                  >
                    {selectedGender}
                    <X size={12} />
                  </button>
                )}

                {maxPriceFilter !== null && (
                  <button
                    type="button"
                    onClick={() => setMaxPriceFilter(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-700 transition-colors hover:border-[#B8955B] hover:text-[#B8955B]"
                  >
                    Up to {formatPrice(activePriceLimit)}
                    <X size={12} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={clearFilters}
                  className="ml-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8955B] transition-colors hover:text-neutral-950"
                >
                  Clear All
                </button>

              </div>
            )}

            {/* LOADING */}

            {loading && (
              <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <ProductSkeleton key={i} />
                ))}
              </div>
            )}

            {/* ERROR */}

            {!loading && error && (
              <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-[#F8F5EF] px-6 py-16 text-center">

                <div className="grid h-14 w-14 place-items-center rounded-full bg-red-50 text-red-500">
                  <X size={22} strokeWidth={1.6} />
                </div>

                <h3 className="mt-5 font-serif text-xl font-medium text-neutral-950">
                  Products Could Not Be Loaded
                </h3>

                <p className="mt-2 max-w-md text-sm leading-7 text-neutral-500">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={loadProducts}
                  className="mt-6 rounded-full bg-neutral-950 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[#B8955B]"
                >
                  Try Again
                </button>

              </div>
            )}

            {/* EMPTY */}

            {!loading && !error && filteredProducts.length === 0 && (
              <EmptyState
                hasProducts={products.length > 0}
                onClear={clearFilters}
              />
            )}

            {/* GRID */}

            {!loading && !error && filteredProducts.length > 0 && (
              <>
                <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">

                  {visibleProducts.map((product, index) => {
                    const id = product._id || product.id || product.slug || index;
                    return (
                      <ProductCard
                        key={id}
                        product={product}
                        isWishlisted={wishlist.includes(
                          product._id || product.id || product.slug
                        )}
                        onToggleWishlist={toggleWishlist}
                      />
                    );
                  })}

                </div>

                {/* LOAD MORE */}

                {visibleCount < filteredProducts.length && (
                  <div className="mt-14 text-center">

                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((c) => c + 9)
                      }
                      className="group inline-flex items-center justify-center gap-3 rounded-full bg-neutral-950 px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#B8955B] sm:text-[11px]"
                    >
                      Load More Products
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>

                    <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                      Showing {visibleProducts.length} of{" "}
                      {filteredProducts.length} products
                    </p>

                  </div>
                )}

                {/* END OF COLLECTION */}

                {visibleCount >= filteredProducts.length &&
                  filteredProducts.length > 9 && (
                    <div className="mt-14 flex items-center justify-center gap-3">
                      <span className="h-px w-10 bg-[#B8955B]" />
                      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B8955B]">
                        End Of Collection
                      </p>
                      <span className="h-px w-10 bg-[#B8955B]" />
                    </div>
                  )}
              </>
            )}

          </div>
        </div>
      </section>

      {/* =================================================
          BOTTOM DARK CTA (matches Footer)
      ================================================== */}

      <section className="relative overflow-hidden bg-[#14120F] px-5 py-20 text-center sm:px-10 lg:py-24">

        <div className="relative mx-auto max-w-2xl">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#B8955B]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#B8955B] sm:text-[11px]">
              Khaas Fragrance
            </p>
            <span className="h-px w-8 bg-[#B8955B]" />
          </div>

          <h2 className="text-balance font-serif text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-white">
            Every Scent Tells
            <span className="block italic text-neutral-400">
              A Story.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm font-light leading-7 text-neutral-400 sm:text-base sm:leading-8">
            Discover a fragrance that reflects who you are. Make every
            moment memorable with a scent that leaves a lasting
            impression.
          </p>

          <Link
            href="/shop"
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-950 transition-colors duration-300 hover:bg-[#B8955B] hover:text-white sm:text-[11px]"
          >
            Explore Our Collection
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

        </div>

      </section>

    </main>
  );
}