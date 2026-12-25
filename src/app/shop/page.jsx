"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

// =====================================================
// ICONS
// =====================================================

function SearchIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

function SlidersIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 21v-7" />
      <path d="M4 10V3" />
      <path d="M12 21v-9" />
      <path d="M12 8V3" />
      <path d="M20 21v-5" />
      <path d="M20 12V3" />
      <path d="M2 14h4" />
      <path d="M10 8h4" />
      <path d="M18 16h4" />
    </svg>
  );
}

function ArrowRightIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ChevronDownIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function CloseIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m18 6-12 12" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function ImagePlaceholder() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#eee9e1] text-[#a39785]">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="42"
        height="42"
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

      <span className="mt-3 text-[10px] uppercase tracking-[0.18em]">
        Image Coming Soon
      </span>
    </div>
  );
}

// =====================================================
// HELPER FUNCTIONS
// =====================================================

function extractProducts(data) {
  if (Array.isArray(data)) return data;

  if (Array.isArray(data?.products)) return data.products;

  if (Array.isArray(data?.data)) return data.data;

  if (Array.isArray(data?.data?.products)) {
    return data.data.products;
  }

  if (Array.isArray(data?.result?.products)) {
    return data.result.products;
  }

  return [];
}

function getProductImage(product) {
  if (
    typeof product?.mainImage === "string" &&
    product.mainImage.trim()
  ) {
    return product.mainImage;
  }

  if (product?.mainImage?.url) {
    return product.mainImage.url;
  }

  if (Array.isArray(product?.images) && product.images.length > 0) {
    const firstImage = product.images[0];

    if (typeof firstImage === "string") {
      return firstImage;
    }

    if (firstImage?.url) {
      return firstImage.url;
    }
  }

  return "";
}

function formatPrice(price) {
  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice)) {
    return "Price unavailable";
  }

  return `Rs. ${numericPrice.toLocaleString("en-PK", {
    maximumFractionDigits: 2,
  })}`;
}

function formatLabel(value) {
  if (!value) return "";

  return String(value)
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

// =====================================================
// PRODUCT CARD
// =====================================================

function ProductCard({ product }) {
  const image = getProductImage(product);

  const productUrl = product.slug
    ? `/products/${product.slug}`
    : "/shop";

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#ebe6dd] bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[#c9b18d] hover:shadow-[0_18px_50px_rgba(48,38,24,0.10)]">

      {/* Product Image */}
      <Link
        href={productUrl}
        className="relative block overflow-hidden bg-[#f1eee8]"
        aria-label={`View ${product.name || "product"}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden">

          {image ? (
            <img
              src={image}
              alt={product.name || "Khaas Fragrance product"}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <ImagePlaceholder />
          )}

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Category */}
          {product.category && (
            <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#544633] backdrop-blur-sm">
              {formatLabel(product.category)}
            </span>
          )}

          {/* Gender */}
          {product.gender && (
            <span className="absolute right-4 top-4 rounded-full bg-[#29231c]/85 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-sm">
              {formatLabel(product.gender)}
            </span>
          )}

          {/* Hover Action */}
          <div className="absolute bottom-4 left-4 right-4 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#30291f] shadow-lg">
              Explore Fragrance
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </Link>

      {/* Product Information */}
      <div className="p-4 sm:p-5">

        {product.brand && (
          <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#a48961]">
            {product.brand}
          </p>
        )}

        <Link href={productUrl}>
          <h3 className="line-clamp-1 text-base font-semibold tracking-wide text-[#29241e] transition-colors duration-300 group-hover:text-[#a18458] sm:text-lg">
            {product.name || "Unnamed Fragrance"}
          </h3>
        </Link>

        {product.shortDescription ? (
          <p className="mt-2 line-clamp-2 min-h-[40px] text-xs leading-5 text-[#898176]">
            {product.shortDescription}
          </p>
        ) : (
          <p className="mt-2 min-h-[40px] text-xs leading-5 text-[#b0a99e]">
            Discover this beautiful fragrance.
          </p>
        )}

        {/* Divider */}
        <div className="my-4 h-px bg-[#eeeae3]" />

        {/* Price and Details */}
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#a29a8e]">
              Price
            </p>

            <p className="mt-1 text-lg font-bold tracking-wide text-[#30291f]">
              {formatPrice(product.price)}
            </p>
          </div>

          <Link
            href={productUrl}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d9d0c2] text-[#776447] transition-all duration-300 hover:border-[#30291f] hover:bg-[#30291f] hover:text-white"
            aria-label={`View details of ${product.name || "product"}`}
          >
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* View Details */}
        <Link
          href={productUrl}
          className="mt-5 flex w-full items-center justify-center rounded-lg border border-[#30291f] bg-transparent px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#30291f] transition-all duration-300 hover:bg-[#30291f] hover:text-white"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}

// =====================================================
// PRODUCT SKELETON
// =====================================================

function ProductSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#ebe6dd] bg-white">
      <div className="aspect-[4/5] animate-pulse bg-[#eeeae3]" />

      <div className="space-y-4 p-5">
        <div className="h-3 w-1/3 animate-pulse rounded bg-[#eeeae3]" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-[#eeeae3]" />
        <div className="h-3 w-full animate-pulse rounded bg-[#eeeae3]" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-[#eeeae3]" />
        <div className="h-10 w-full animate-pulse rounded bg-[#eeeae3]" />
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
    <aside className="h-fit rounded-2xl border border-[#e9e3d9] bg-white shadow-[0_5px_25px_rgba(42,34,22,0.04)] lg:sticky lg:top-28">

      {/* Sidebar Heading */}
      <div className="flex items-center justify-between border-b border-[#eee8df] px-5 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f4f0e9] text-[#9a7950]">
            <SlidersIcon className="h-4 w-4" />
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#30291f]">
              Filters
            </h3>

            <p className="mt-1 text-[10px] text-[#a39a8d]">
              Refine your selection
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {activeFilterCount > 0 && (
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#30291f] px-2 text-[10px] font-semibold text-white">
              {activeFilterCount}
            </span>
          )}

          <button
            type="button"
            onClick={clearFilters}
            className="hidden text-[10px] font-semibold uppercase tracking-wider text-[#a18458] underline underline-offset-4 transition hover:text-[#30291f] sm:block"
          >
            Reset
          </button>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((previous) => !previous)}
            className="rounded-md p-1.5 text-[#76664f] hover:bg-[#f4f0e9] lg:hidden"
            aria-label={mobileFiltersOpen ? "Hide filters" : "Show filters"}
            aria-expanded={mobileFiltersOpen}
          >
            <ChevronDownIcon
              className={`h-4 w-4 transition-transform duration-300 ${
                mobileFiltersOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Filter Content */}
      <div className={`${mobileFiltersOpen ? "block" : "hidden"} lg:block`}>

        <div className="space-y-7 p-5 sm:p-6">

          {/* Search */}
          <div>
            <label
              htmlFor="shop-search"
              className="mb-3 block text-[10px] font-bold uppercase tracking-[0.17em] text-[#554b3f]"
            >
              Search Products
            </label>

            <div className="relative">
              <input
                id="shop-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Find your fragrance..."
                className="w-full rounded-lg border border-[#e8e1d6] bg-[#fbfaf8] py-3 pl-4 pr-10 text-xs text-[#30291f] outline-none transition placeholder:text-[#aaa397] focus:border-[#a88b62] focus:ring-2 focus:ring-[#a88b62]/10"
              />

              <SearchIcon className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a8c78]" />
            </div>
          </div>

          <div className="h-px bg-[#eee9e1]" />

          {/* Categories */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#554b3f]">
                Categories
              </h4>

              <span className="text-[10px] text-[#aaa193]">
                {categories.length}
              </span>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={`flex w-full items-center justify-between text-left text-xs transition ${
                  selectedCategory === "All"
                    ? "font-bold text-[#9a7950]"
                    : "text-[#797166] hover:text-[#30291f]"
                }`}
              >
                <span>All Categories</span>

                {selectedCategory === "All" && (
                  <span className="text-sm">✓</span>
                )}
              </button>

              {categories.map((category) => {
                const count = products.filter(
                  (product) =>
                    String(product.category || "").toLowerCase() ===
                    category.toLowerCase()
                ).length;

                const isSelected = selectedCategory === category;

                return (
                  <button
                    type="button"
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`flex w-full items-center justify-between text-left text-xs transition ${
                      isSelected
                        ? "font-bold text-[#9a7950]"
                        : "text-[#797166] hover:text-[#30291f]"
                    }`}
                  >
                    <span>{formatLabel(category)}</span>

                    <span className="flex items-center gap-2">
                      <span className="text-[10px] text-[#b1a99d]">
                        {count}
                      </span>

                      {isSelected && <span>✓</span>}
                    </span>
                  </button>
                );
              })}

              {categories.length === 0 && (
                <p className="text-xs text-[#a49c90]">
                  No categories available.
                </p>
              )}
            </div>
          </div>

          <div className="h-px bg-[#eee9e1]" />

          {/* Gender */}
          <div>
            <h4 className="mb-4 text-[10px] font-bold uppercase tracking-[0.17em] text-[#554b3f]">
              Fragrance For
            </h4>

            <div className="space-y-3">
              {["All", "Men", "Women", "Unisex"].map((gender) => {
                const isSelected = selectedGender === gender;

                return (
                  <button
                    type="button"
                    key={gender}
                    onClick={() => setSelectedGender(gender)}
                    className={`flex w-full items-center justify-between text-left text-xs transition ${
                      isSelected
                        ? "font-bold text-[#9a7950]"
                        : "text-[#797166] hover:text-[#30291f]"
                    }`}
                  >
                    <span>
                      {gender === "All" ? "All Fragrances" : gender}
                    </span>

                    {isSelected && (
                      <span className="text-sm">✓</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-px bg-[#eee9e1]" />

          {/* Price */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#554b3f]">
                Maximum Price
              </h4>

              <button
                type="button"
                onClick={() => setMaxPriceFilter(null)}
                className="text-[10px] text-[#a18458] underline underline-offset-4 hover:text-[#30291f]"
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
                  onChange={(event) =>
                    setMaxPriceFilter(Number(event.target.value))
                  }
                  className="w-full cursor-pointer accent-[#9a7950]"
                  aria-label="Maximum product price"
                />

                <div className="mt-3 flex items-center justify-between text-[10px] text-[#968d80]">
                  <span>Rs. 0</span>

                  <span className="font-bold text-[#514332]">
                    Up to {formatPrice(activePriceLimit)}
                  </span>
                </div>
              </>
            ) : (
              <p className="text-xs text-[#a49c90]">
                Price filter will be available when products are loaded.
              </p>
            )}
          </div>

          {/* Mobile Reset */}
          <button
            type="button"
            onClick={() => {
              clearFilters();
              setMobileFiltersOpen(false);
            }}
            className="w-full rounded-lg border border-[#ded5c8] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#514332] transition hover:border-[#30291f] hover:bg-[#30291f] hover:text-white sm:hidden"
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
    <div className="rounded-2xl border border-[#eae5dd] bg-white px-5 py-20 text-center">

      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f4f0e9] text-[#a18458]">
        <SearchIcon className="h-8 w-8" />
      </div>

      <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a18458]">
        Khaas Fragrance
      </p>

      <h3 className="mt-3 text-2xl font-semibold text-[#30291f]">
        {hasProducts
          ? "No Matching Fragrances"
          : "Collection Coming Soon"}
      </h3>

      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#898176]">
        {hasProducts
          ? "We couldn't find products matching your selected filters. Try changing your search or filters."
          : "Our fragrance collection will appear here once products are added."}
      </p>

      {hasProducts && (
        <button
          type="button"
          onClick={onClear}
          className="mt-7 rounded-lg bg-[#30291f] px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#9a7950]"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}

// =====================================================
// MAIN SHOP PAGE
// =====================================================

export default function ShopPage() {

  // ---------------------------------------------------
  // PRODUCTS
  // ---------------------------------------------------

  const [products, setProducts] = useState([]);

  // ---------------------------------------------------
  // LOADING AND ERROR
  // ---------------------------------------------------

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ---------------------------------------------------
  // SEARCH AND FILTERS
  // ---------------------------------------------------

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedGender, setSelectedGender] = useState("All");
  const [maxPriceFilter, setMaxPriceFilter] = useState(null);

  // ---------------------------------------------------
  // SORTING AND PAGINATION
  // ---------------------------------------------------

  const [sortBy, setSortBy] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(9);

  // ---------------------------------------------------
  // FETCH PRODUCTS
  // ---------------------------------------------------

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
        throw new Error(
          data?.message || "Unable to load products."
        );
      }

      const productList = extractProducts(data);

      setProducts(productList);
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

  // ---------------------------------------------------
  // RESET PAGINATION WHEN FILTERS CHANGE
  // ---------------------------------------------------

  useEffect(() => {
    setVisibleCount(9);
  }, [
    searchQuery,
    selectedCategory,
    selectedGender,
    maxPriceFilter,
    sortBy,
  ]);

  // ---------------------------------------------------
  // DYNAMIC CATEGORIES
  // ---------------------------------------------------

  const categories = useMemo(() => {
    const categoryList = products
      .map((product) => product.category)
      .filter(Boolean)
      .map((category) => String(category).trim())
      .filter(Boolean);

    return [...new Set(categoryList)].sort((a, b) =>
      a.localeCompare(b)
    );
  }, [products]);

  // ---------------------------------------------------
  // MAXIMUM PRODUCT PRICE
  // ---------------------------------------------------

  const maxProductPrice = useMemo(() => {
    const prices = products
      .map((product) => Number(product.price))
      .filter((price) => Number.isFinite(price) && price >= 0);

    return prices.length > 0 ? Math.max(...prices) : 0;
  }, [products]);

  const activePriceLimit =
    maxPriceFilter === null
      ? maxProductPrice
      : Math.min(maxPriceFilter, maxProductPrice);

  // ---------------------------------------------------
  // ACTIVE FILTER COUNT
  // ---------------------------------------------------

  const activeFilterCount = [
    Boolean(searchQuery.trim()),
    selectedCategory !== "All",
    selectedGender !== "All",
    maxPriceFilter !== null,
  ].filter(Boolean).length;

  // ---------------------------------------------------
  // SEARCH, FILTER AND SORT
  // ---------------------------------------------------

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();

      result = result.filter((product) => {
        const searchableText = [
          product.name,
          product.brand,
          product.category,
          product.gender,
          product.shortDescription,
          product.fullDescription,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(query);
      });
    }

    // Category
    if (selectedCategory !== "All") {
      result = result.filter(
        (product) =>
          String(product.category || "").toLowerCase() ===
          selectedCategory.toLowerCase()
      );
    }

    // Gender
    if (selectedGender !== "All") {
      result = result.filter(
        (product) =>
          String(product.gender || "").toLowerCase() ===
          selectedGender.toLowerCase()
      );
    }

    // Maximum Price
    result = result.filter((product) => {
      const price = Number(product.price);

      return (
        Number.isFinite(price) &&
        price <= activePriceLimit
      );
    });

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort(
          (a, b) => Number(a.price) - Number(b.price)
        );
        break;

      case "price-high":
        result.sort(
          (a, b) => Number(b.price) - Number(a.price)
        );
        break;

      case "name":
        result.sort((a, b) =>
          String(a.name || "").localeCompare(
            String(b.name || "")
          )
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

  // ---------------------------------------------------
  // VISIBLE PRODUCTS
  // ---------------------------------------------------

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  // ---------------------------------------------------
  // CLEAR FILTERS
  // ---------------------------------------------------

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedGender("All");
    setMaxPriceFilter(null);
    setSortBy("newest");
    setVisibleCount(9);
  };

  // ===================================================
  // PAGE UI
  // ===================================================

  return (
    <main className="min-h-screen bg-[#fbfaf8] text-[#30291f]">

      {/* =================================================
          HERO SECTION
      ================================================== */}

      <section className="relative isolate overflow-hidden bg-[#191713] text-white">

        {/* Background Decoration */}
        <div className="pointer-events-none absolute -right-40 -top-44 h-[520px] w-[520px] rounded-full border border-[#b89b6d]/10" />

        <div className="pointer-events-none absolute -right-20 -top-24 h-[380px] w-[380px] rounded-full border border-[#b89b6d]/15" />

        <div className="pointer-events-none absolute -bottom-64 -left-40 h-[500px] w-[500px] rounded-full border border-[#b89b6d]/10" />

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(176,143,91,0.13),transparent_35%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10 lg:py-24">

          {/* Hero Text */}
          <div className="relative z-10 text-center lg:text-left">

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#b89b6d]/30 bg-white/[0.03] px-4 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c6a777]" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#c6a777] sm:text-[10px]">
                Khaas Fragrance Collection
              </span>
            </div>

            <h1 className="text-4xl font-light leading-[1.2] tracking-wide text-[#f8f5ef] sm:text-5xl lg:text-6xl xl:text-7xl">
              Discover Your

              <span className="mt-2 block font-semibold text-[#c9ae82]">
                Signature Scent.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#c2bcb2] sm:text-base lg:mx-0">
              A fragrance is more than a scent. It is an expression
              of personality, elegance and individuality. Explore
              our collection and discover the fragrance that feels
              uniquely yours.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">

              <a
                href="#collection"
                className="group flex w-full items-center justify-center gap-3 rounded-lg bg-[#c4a477] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#211c16] transition-all duration-300 hover:bg-[#e0c49a] sm:w-auto"
              >
                Explore Collection

                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#collection"
                className="flex w-full items-center justify-center rounded-lg border border-white/20 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#eee8de] transition-all duration-300 hover:border-[#c4a477] hover:text-[#c4a477] sm:w-auto"
              >
                Discover Your Scent
              </a>
            </div>

            {/* Hero Bottom Detail */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-[9px] font-medium uppercase tracking-[0.18em] text-[#a9a093] sm:gap-9 lg:justify-start">
              <span>Timeless Elegance</span>

              <span className="h-1 w-1 rounded-full bg-[#c4a477]" />

              <span>Distinctive Character</span>

              <span className="h-1 w-1 rounded-full bg-[#c4a477]" />

              <span>Made To Be Remembered</span>
            </div>
          </div>

          {/* Decorative Perfume Visual */}
          <div className="relative mx-auto flex h-[340px] w-full max-w-md items-center justify-center sm:h-[430px]">

            {/* Outer Rings */}
            <div className="absolute h-[300px] w-[300px] rounded-full border border-[#c4a477]/15 sm:h-[390px] sm:w-[390px]" />

            <div className="absolute h-[245px] w-[245px] rounded-full border border-[#c4a477]/20 sm:h-[325px] sm:w-[325px]" />

            <div className="absolute h-[190px] w-[190px] rounded-full bg-[#c4a477]/[0.05] blur-2xl sm:h-[260px] sm:w-[260px]" />

            {/* Bottle */}
            <div className="relative z-10 flex flex-col items-center">

              {/* Bottle Cap */}
              <div className="relative z-20 h-9 w-16 rounded-t-md border border-[#e4c995]/70 bg-gradient-to-r from-[#795c35] via-[#d5b47d] to-[#70512d] shadow-[0_5px_20px_rgba(0,0,0,0.4)] sm:h-12 sm:w-20">
                <div className="absolute inset-x-2 top-1 h-px bg-white/40" />
              </div>

              {/* Bottle Neck */}
              <div className="h-5 w-12 border-x border-[#d6bb8c]/60 bg-gradient-to-r from-[#746044] via-[#d7bd8b] to-[#746044] sm:h-7 sm:w-16" />

              {/* Bottle Body */}
              <div className="relative h-44 w-36 overflow-hidden rounded-[24px] border border-[#e4d0aa]/70 bg-gradient-to-br from-[#d5c09b]/50 via-[#92754b]/70 to-[#332a1e]/90 shadow-[0_18px_55px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:h-56 sm:w-44">

                {/* Glass Shine */}
                <div className="absolute left-5 top-3 h-28 w-3 rounded-full bg-white/20 blur-[2px]" />

                <div className="absolute right-5 top-5 h-20 w-1 rounded-full bg-white/10" />

                {/* Inner Liquid Effect */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#a47d44]/50 to-transparent" />

                {/* Label */}
                <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 border-y border-[#e0c99e]/50 py-5 text-center sm:py-7">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#f5dfb6]">
                    Khaas
                  </p>

                  <div className="mx-auto my-2 h-px w-10 bg-[#d2b17e]" />

                  <p className="text-[7px] uppercase tracking-[0.22em] text-[#e9d4ae] sm:text-[8px]">
                    Fragrance
                  </p>
                </div>

                {/* Glass Highlight */}
                <div className="absolute bottom-3 left-4 right-4 h-px bg-white/25" />
              </div>

              {/* Bottle Base Shadow */}
              <div className="mt-4 h-3 w-36 rounded-full bg-black/50 blur-md sm:w-48" />
            </div>

            {/* Side Floating Details */}
            <div className="absolute left-0 top-1/4 rounded-lg border border-[#c4a477]/25 bg-[#28231c]/80 px-4 py-3 backdrop-blur-sm">
              <p className="text-[8px] uppercase tracking-[0.2em] text-[#a99c83]">
                The Art Of
              </p>

              <p className="mt-1 text-xs font-semibold tracking-wide text-[#e3c89d]">
                Fragrance
              </p>
            </div>

            <div className="absolute bottom-1/4 right-0 rounded-lg border border-[#c4a477]/25 bg-[#28231c]/80 px-4 py-3 backdrop-blur-sm">
              <p className="text-[8px] uppercase tracking-[0.2em] text-[#a99c83]">
                Find Your
              </p>

              <p className="mt-1 text-xs font-semibold tracking-wide text-[#e3c89d]">
                Signature
              </p>
            </div>

            {/* Small Decorative Stars */}
            <span className="absolute left-[18%] top-[15%] text-lg text-[#c4a477]">
              ✦
            </span>

            <span className="absolute right-[18%] top-[18%] text-xs text-[#c4a477]">
              ✧
            </span>

            <span className="absolute bottom-[15%] left-[22%] text-xs text-[#c4a477]">
              ✧
            </span>

            <span className="absolute bottom-[12%] right-[22%] text-lg text-[#c4a477]">
              ✦
            </span>
          </div>
        </div>
      </section>

      {/* =================================================
          COLLECTION BENEFITS STRIP
      ================================================== */}

      <section className="border-b border-[#e9e3d9] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#eee8df] px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">

          <div className="flex items-center justify-center gap-4 px-4 py-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f0e9] text-[#9a7950]">
              <span className="text-xl">✧</span>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#514332]">
                Curated Collection
              </p>

              <p className="mt-1 text-[11px] text-[#948b7f]">
                Discover unique fragrances
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 px-4 py-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f0e9] text-[#9a7950]">
              <span className="text-lg">◇</span>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#514332]">
                Men • Women • Unisex
              </p>

              <p className="mt-1 text-[11px] text-[#948b7f]">
                Explore different fragrance styles
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 px-4 py-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f0e9] text-[#9a7950]">
              <span className="text-xl">⌖</span>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#514332]">
                Find Your Scent
              </p>

              <p className="mt-1 text-[11px] text-[#948b7f]">
                Choose your signature fragrance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          COLLECTION INTRO
      ================================================== */}

      <section
        id="collection"
        className="scroll-mt-24 bg-[#fbfaf8] px-5 pb-8 pt-16 sm:px-8 lg:pb-12 lg:pt-20"
      >
        <div className="mx-auto max-w-7xl text-center">

          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a18458]">
            The Khaas Experience
          </p>

          <h2 className="mt-4 text-3xl font-light tracking-wide text-[#30291f] sm:text-4xl lg:text-5xl">
            Explore Our

            <span className="font-semibold text-[#a18458]">
              {" "}Fragrance Collection
            </span>
          </h2>

          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#c6ad89]" />

            <span className="text-xs text-[#a18458]">✦</span>

            <span className="h-px w-10 bg-[#c6ad89]" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#8d857a]">
            From captivating everyday fragrances to distinctive
            signature scents, discover a collection that celebrates
            individuality, confidence and timeless elegance.
          </p>
        </div>
      </section>

      {/* =================================================
          SHOP CONTENT
      ================================================== */}

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-5 sm:px-8 lg:px-10">

        {/* Collection Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 border-b border-[#e9e3d9] pb-7 sm:flex-row sm:items-end">

          <div>
            <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.25em] text-[#a18458]">
              Discover Something Special
            </p>

            <h2 className="text-2xl font-semibold tracking-wide text-[#30291f] sm:text-3xl">
              All Fragrances
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-6 text-[#898176]">
              Browse our available collection and find a fragrance
              that matches your personality.
            </p>
          </div>

          {!loading && !error && (
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1ece3] text-[#9a7950]">
                <span className="text-sm">✧</span>
              </div>

              <div>
                <p className="text-lg font-bold text-[#30291f]">
                  {filteredProducts.length}
                </p>

                <p className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#948b7f]">
                  {filteredProducts.length === 1
                    ? "Fragrance Available"
                    : "Fragrances Available"}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar + Products */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-9">

          {/* Filter Sidebar */}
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

          {/* Products Area */}
          <div className="min-w-0">

            {/* Toolbar */}
            <div className="mb-5 flex flex-col justify-between gap-4 rounded-xl border border-[#e9e3d9] bg-white px-4 py-4 sm:flex-row sm:items-center sm:px-5">

              <div>
                <p className="text-xs font-medium text-[#514a40]">
                  {loading
                    ? "Loading your collection..."
                    : `Showing ${visibleProducts.length} of ${filteredProducts.length} fragrances`}
                </p>

                {!loading && (
                  <p className="mt-1 text-[10px] text-[#a49b8e]">
                    Explore and discover your next signature scent.
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <label
                  htmlFor="sort-products"
                  className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8b8174]"
                >
                  Sort By
                </label>

                <div className="relative min-w-0 flex-1 sm:flex-none">
                  <select
                    id="sort-products"
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                    className="w-full appearance-none rounded-lg border border-[#e7e0d6] bg-[#fbfaf8] py-3 pl-3 pr-9 text-xs text-[#514a40] outline-none transition focus:border-[#a68a63] sm:min-w-[175px]"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </select>

                  <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#827665]" />
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {!loading && !error && activeFilterCount > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">

                <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-[#958b7e]">
                  Active:
                </span>

                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="flex items-center gap-2 rounded-full border border-[#e6ddcf] bg-white px-3 py-2 text-[10px] text-[#655640] transition hover:border-[#a18458]"
                  >
                    Search: {searchQuery}
                    <CloseIcon className="h-3 w-3" />
                  </button>
                )}

                {selectedCategory !== "All" && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("All")}
                    className="flex items-center gap-2 rounded-full border border-[#e6ddcf] bg-white px-3 py-2 text-[10px] text-[#655640] transition hover:border-[#a18458]"
                  >
                    {formatLabel(selectedCategory)}
                    <CloseIcon className="h-3 w-3" />
                  </button>
                )}

                {selectedGender !== "All" && (
                  <button
                    type="button"
                    onClick={() => setSelectedGender("All")}
                    className="flex items-center gap-2 rounded-full border border-[#e6ddcf] bg-white px-3 py-2 text-[10px] text-[#655640] transition hover:border-[#a18458]"
                  >
                    {selectedGender}
                    <CloseIcon className="h-3 w-3" />
                  </button>
                )}

                {maxPriceFilter !== null && (
                  <button
                    type="button"
                    onClick={() => setMaxPriceFilter(null)}
                    className="flex items-center gap-2 rounded-full border border-[#e6ddcf] bg-white px-3 py-2 text-[10px] text-[#655640] transition hover:border-[#a18458]"
                  >
                    Up to {formatPrice(activePriceLimit)}
                    <CloseIcon className="h-3 w-3" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={clearFilters}
                  className="ml-1 text-[10px] font-semibold text-[#a18458] underline underline-offset-4 transition hover:text-[#30291f]"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <ProductSkeleton key={index} />
                ))}
              </div>
            )}

            {/* Error State */}
            {!loading && error && (
              <div className="rounded-2xl border border-red-200 bg-white px-5 py-16 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
                  <CloseIcon className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-[#30291f]">
                  Products Could Not Be Loaded
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#898176]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={loadProducts}
                  className="mt-7 rounded-lg bg-[#30291f] px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#9a7950]"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredProducts.length === 0 && (
              <EmptyState
                hasProducts={products.length > 0}
                onClear={clearFilters}
              />
            )}

            {/* Product Grid */}
            {!loading && !error && filteredProducts.length > 0 && (
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleProducts.map((product, index) => (
                    <ProductCard
                      key={
                        product._id ||
                        product.id ||
                        product.slug ||
                        index
                      }
                      product={product}
                    />
                  ))}
                </div>

                {/* Load More */}
                {visibleCount < filteredProducts.length && (
                  <div className="mt-12 text-center">

                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((current) => current + 9)
                      }
                      className="group inline-flex min-w-56 items-center justify-center gap-3 rounded-lg border border-[#30291f] bg-transparent px-8 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#30291f] transition-all duration-300 hover:bg-[#30291f] hover:text-white"
                    >
                      Load More Products

                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>

                    <p className="mt-4 text-[10px] tracking-wide text-[#a0978b]">
                      Showing {visibleProducts.length} of{" "}
                      {filteredProducts.length} products
                    </p>
                  </div>
                )}

                {/* End of Collection */}
                {visibleCount >= filteredProducts.length &&
                  filteredProducts.length > 9 && (
                    <div className="mt-14 text-center">
                      <div className="mx-auto mb-4 h-px w-16 bg-[#c6ad89]" />

                      <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#a18458]">
                        You Have Explored The Collection
                      </p>
                    </div>
                  )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* =================================================
          BOTTOM BRAND SECTION
      ================================================== */}

      <section className="relative overflow-hidden bg-[#211d17] px-5 py-16 text-center sm:px-8 lg:py-20">

        <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full border border-[#c4a477]/10" />

        <div className="pointer-events-none absolute -bottom-36 -right-16 h-80 w-80 rounded-full border border-[#c4a477]/10" />

        <div className="relative mx-auto max-w-3xl">

          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#c4a477]">
            Khaas Fragrance
          </p>

          <h2 className="mt-5 text-3xl font-light leading-snug text-[#f4efe6] sm:text-4xl">
            Every Scent Tells

            <span className="block font-semibold text-[#c4a477]">
              A Story.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-xs leading-7 text-[#b9b0a3] sm:text-sm">
            Discover a fragrance that reflects who you are.
            Make every moment memorable with a scent that
            leaves a lasting impression.
          </p>

          <a
            href="#collection"
            className="group mt-8 inline-flex items-center gap-3 border-b border-[#c4a477] pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e2c69b] transition hover:text-white"
          >
            Explore Our Collection

            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </main>
  );
}