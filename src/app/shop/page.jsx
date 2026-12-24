
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

// ---------------------------------------------
// Helper: API response se products ki array nikalna
// ---------------------------------------------
function extractProducts(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.products)) return data.products;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.products)) return data.data.products;
  if (Array.isArray(data?.result?.products)) return data.result.products;

  return [];
}

// ---------------------------------------------
// Helper: Product ki image find karna
// ---------------------------------------------
function getProductImage(product) {
  if (typeof product?.mainImage === "string" && product.mainImage.trim()) {
    return product.mainImage;
  }

  if (product?.mainImage?.url) {
    return product.mainImage.url;
  }

  if (Array.isArray(product?.images) && product.images.length > 0) {
    const firstImage = product.images[0];

    if (typeof firstImage === "string") return firstImage;
    if (firstImage?.url) return firstImage.url;
  }

  return "";
}

// ---------------------------------------------
// Helper: Price ko PKR format mein show karna
// ---------------------------------------------
function formatPrice(price) {
  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice)) {
    return "Price unavailable";
  }

  return `Rs. ${numericPrice.toLocaleString("en-PK", {
    maximumFractionDigits: 2,
  })}`;
}

// ---------------------------------------------
// Helper: Category/Gender display format
// ---------------------------------------------
function formatLabel(value) {
  if (!value) return "";

  return String(value)
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

// ---------------------------------------------
// Product Card Component
// ---------------------------------------------
function ProductCard({ product }) {
  const image = getProductImage(product);
  const productUrl = product.slug
    ? `/products/${product.slug}`
    : "/shop";

  return (
    <article className="group overflow-hidden rounded-xl border border-[#eae6df] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <Link
        href={productUrl}
        className="relative block overflow-hidden bg-[#f3f0eb]"
      >
        <div className="flex aspect-[4/5] items-center justify-center overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={product.name || "Khaas Fragrance product"}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-[#a69b8c]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="42"
                height="42"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
              <span className="text-xs tracking-wide">
                Image coming soon
              </span>
            </div>
          )}
        </div>

        {/* Category Badge */}
        {product.category && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#514536] shadow-sm">
            {formatLabel(product.category)}
          </span>
        )}
      </Link>

      {/* Product Information */}
      <div className="p-4 sm:p-5">
        {product.brand && (
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#a18b6c]">
            {product.brand}
          </p>
        )}

        <Link href={productUrl}>
          <h3 className="line-clamp-1 text-base font-semibold text-[#24201c] transition-colors group-hover:text-[#9a7950] sm:text-lg">
            {product.name || "Unnamed Fragrance"}
          </h3>
        </Link>

        {product.shortDescription && (
          <p className="mt-2 line-clamp-2 min-h-[40px] text-xs leading-5 text-[#827b72]">
            {product.shortDescription}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#eeeae4] pt-4">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#999085]">
              Price
            </p>
            <p className="mt-1 text-base font-bold text-[#26211c]">
              {formatPrice(product.price)}
            </p>
          </div>

          {product.gender && (
            <span className="rounded-full bg-[#f5f1eb] px-3 py-1.5 text-[10px] font-medium text-[#71604b]">
              {formatLabel(product.gender)}
            </span>
          )}
        </div>

        <Link
          href={productUrl}
          className="mt-4 flex w-full items-center justify-center rounded-md border border-[#30291f] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#30291f] transition-all duration-300 hover:bg-[#30291f] hover:text-white"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}

// ---------------------------------------------
// Loading Skeleton
// ---------------------------------------------
function ProductSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#eae6df] bg-white">
      <div className="aspect-[4/5] animate-pulse bg-[#eeeae4]" />

      <div className="space-y-3 p-5">
        <div className="h-3 w-1/3 animate-pulse rounded bg-[#eeeae4]" />
        <div className="h-5 w-3/4 animate-pulse rounded bg-[#eeeae4]" />
        <div className="h-3 w-full animate-pulse rounded bg-[#eeeae4]" />
        <div className="h-10 w-full animate-pulse rounded bg-[#eeeae4]" />
      </div>
    </div>
  );
}

// =============================================
// MAIN SHOP PAGE
// =============================================
export default function ShopPage() {
  // Products
  const [products, setProducts] = useState([]);

  // Loading and error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedGender, setSelectedGender] = useState("All");
  const [maxPriceFilter, setMaxPriceFilter] = useState(null);

  // Sorting and pagination
  const [sortBy, setSortBy] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(9);

  // ---------------------------------------------
  // Fetch products from API
  // ---------------------------------------------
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

      const productList = extractProducts(data);

      setProducts(productList);
    } catch (err) {
      console.error("Shop products error:", err);
      setError(err.message || "Something went wrong while loading products.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // ---------------------------------------------
  // Dynamic categories from database products
  // ---------------------------------------------
  const categories = useMemo(() => {
    const categoryList = products
      .map((product) => product.category)
      .filter(Boolean)
      .map((category) => String(category).trim());

    return [...new Set(categoryList)].sort((a, b) =>
      a.localeCompare(b)
    );
  }, [products]);

  // ---------------------------------------------
  // Maximum product price
  // ---------------------------------------------
  const maxProductPrice = useMemo(() => {
    if (products.length === 0) return 0;

    return Math.max(
      ...products.map((product) => {
        const price = Number(product.price);
        return Number.isFinite(price) && price >= 0 ? price : 0;
      })
    );
  }, [products]);

  const activePriceLimit =
    maxPriceFilter === null
      ? maxProductPrice
      : Math.min(maxPriceFilter, maxProductPrice);

  // ---------------------------------------------
  // Search, filter and sort products
  // ---------------------------------------------
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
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

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter(
        (product) =>
          String(product.category || "").toLowerCase() ===
          selectedCategory.toLowerCase()
      );
    }

    // Gender filter
    if (selectedGender !== "All") {
      result = result.filter(
        (product) =>
          String(product.gender || "").toLowerCase() ===
          selectedGender.toLowerCase()
      );
    }

    // Maximum price filter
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

  // ---------------------------------------------
  // Visible products
  // ---------------------------------------------
  const visibleProducts = filteredProducts.slice(0, visibleCount);

  // ---------------------------------------------
  // Reset all filters
  // ---------------------------------------------
  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedGender("All");
    setMaxPriceFilter(null);
    setSortBy("newest");
    setVisibleCount(9);
  };

  // =============================================
  // PAGE UI
  // =============================================
  return (
    <main className="min-h-screen bg-[#fbfaf8] text-[#28231e]">

      {/* =========================================
          HERO SECTION
      ========================================== */}
      <section className="relative overflow-hidden bg-[#191713] text-white">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#b49a70]/20" />
        <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-[#b49a70]/20" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-center sm:py-24 lg:py-28">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#c4a77c] sm:text-xs">
            Khaas Fragrance Collection
          </p>

          <h1 className="text-4xl font-light tracking-wide sm:text-5xl lg:text-6xl">
            Discover Your
            <span className="mt-2 block font-semibold text-[#c9ad83]">
              Signature Scent
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#d0cbc2] sm:text-base">
            Explore our fragrance collection and find a scent
            that reflects your personality and style.
          </p>

          <div className="mt-9 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#c9ad83]">
            <span className="h-px w-10 bg-[#c9ad83]" />
            <span>Explore The Collection</span>
            <span className="h-px w-10 bg-[#c9ad83]" />
          </div>
        </div>
      </section>

      {/* =========================================
          COLLECTION INTRO
      ========================================== */}
      <section className="border-b border-[#eae5dd] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 py-7 text-center sm:grid-cols-3 sm:divide-x sm:divide-[#eee8df]">
          <div className="px-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#514332]">
              Curated Collection
            </p>
            <p className="mt-1 text-xs text-[#928a80]">
              Explore our available fragrances
            </p>
          </div>

          <div className="px-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#514332]">
              Men • Women • Unisex
            </p>
            <p className="mt-1 text-xs text-[#928a80]">
              Discover different fragrance styles
            </p>
          </div>

          <div className="px-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#514332]">
              Find Your Scent
            </p>
            <p className="mt-1 text-xs text-[#928a80]">
              Choose the fragrance that suits you
            </p>
          </div>
        </div>
      </section>

      {/* =========================================
          SHOP CONTENT
      ========================================== */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:py-16">

        {/* Page Heading */}
        <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a18b6c]">
              Shop Collection
            </p>

            <h2 className="text-3xl font-semibold text-[#28231e]">
              All Fragrances
            </h2>

            <p className="mt-2 text-sm text-[#827b72]">
              Browse our available products and find your favourite.
            </p>
          </div>

          {!loading && !error && (
            <p className="text-sm text-[#827b72]">
              Showing{" "}
              <span className="font-semibold text-[#28231e]">
                {filteredProducts.length}
              </span>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          )}
        </div>

        {/* Main Layout: Filters + Products */}
        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-[245px_minmax(0,1fr)]">

          {/* =====================================
              FILTER SIDEBAR
          ====================================== */}
          <aside className="rounded-xl border border-[#eae5dd] bg-white p-5 sm:p-6">

            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em]">
                Filters
              </h3>

              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-[#a18156] underline underline-offset-4 hover:text-[#28231e]"
              >
                Clear All
              </button>
            </div>

            {/* Search */}
            <div className="border-b border-[#eee8df] pb-6">
              <label
                htmlFor="shop-search"
                className="mb-3 block text-xs font-bold uppercase tracking-wider text-[#554b3f]"
              >
                Search Products
              </label>

              <div className="relative">
                <input
                  id="shop-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                    setVisibleCount(9);
                  }}
                  placeholder="Search fragrance..."
                  className="w-full rounded-md border border-[#e7e0d6] bg-[#fbfaf8] px-3 py-3 pr-9 text-xs outline-none transition focus:border-[#a68a63]"
                />

                <svg
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9083]"
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </div>
            </div>

            {/* Category Filter */}
            <div className="border-b border-[#eee8df] py-6">
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#554b3f]">
                Categories
              </h4>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className={`flex w-full items-center justify-between text-left text-xs transition ${
                    selectedCategory === "All"
                      ? "font-bold text-[#9a7950]"
                      : "text-[#777067] hover:text-[#28231e]"
                  }`}
                >
                  <span>All Categories</span>
                  {selectedCategory === "All" && <span>✓</span>}
                </button>

                {categories.map((category) => (
                  <button
                    type="button"
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setVisibleCount(9);
                    }}
                    className={`flex w-full items-center justify-between text-left text-xs transition ${
                      selectedCategory === category
                        ? "font-bold text-[#9a7950]"
                        : "text-[#777067] hover:text-[#28231e]"
                    }`}
                  >
                    <span>{formatLabel(category)}</span>
                    {selectedCategory === category && <span>✓</span>}
                  </button>
                ))}

                {categories.length === 0 && (
                  <p className="text-xs text-[#999085]">
                    No categories available.
                  </p>
                )}
              </div>
            </div>

            {/* Gender Filter */}
            <div className="border-b border-[#eee8df] py-6">
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#554b3f]">
                Fragrance For
              </h4>

              <div className="space-y-3">
                {["All", "Men", "Women", "Unisex"].map((gender) => (
                  <button
                    type="button"
                    key={gender}
                    onClick={() => {
                      setSelectedGender(gender);
                      setVisibleCount(9);
                    }}
                    className={`flex w-full items-center justify-between text-left text-xs transition ${
                      selectedGender === gender
                        ? "font-bold text-[#9a7950]"
                        : "text-[#777067] hover:text-[#28231e]"
                    }`}
                  >
                    <span>
                      {gender === "All" ? "All Fragrances" : gender}
                    </span>
                    {selectedGender === gender && <span>✓</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="pt-6">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#554b3f]">
                  Maximum Price
                </h4>
              </div>

              {maxProductPrice > 0 ? (
                <>
                  <input
                    type="range"
                    min="0"
                    max={maxProductPrice}
                    step={Math.max(1, Math.ceil(maxProductPrice / 100))}
                    value={activePriceLimit}
                    onChange={(event) => {
                      setMaxPriceFilter(Number(event.target.value));
                      setVisibleCount(9);
                    }}
                    className="w-full cursor-pointer accent-[#9a7950]"
                    aria-label="Maximum product price"
                  />

                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#827b72]">
                    <span>Rs. 0</span>
                    <span className="font-semibold text-[#514332]">
                      Up to {formatPrice(activePriceLimit)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMaxPriceFilter(null)}
                    className="mt-3 text-[11px] text-[#9a7950] underline underline-offset-4"
                  >
                    Reset price
                  </button>
                </>
              ) : (
                <p className="text-xs text-[#999085]">
                  Price filter will be available when products are loaded.
                </p>
              )}
            </div>
          </aside>

          {/* =====================================
              PRODUCTS SECTION
          ====================================== */}
          <div className="min-w-0">

            {/* Search and Sort Toolbar */}
            <div className="mb-6 flex flex-col justify-between gap-4 rounded-lg border border-[#eae5dd] bg-white p-4 sm:flex-row sm:items-center">
              <p className="text-xs text-[#827b72]">
                {loading
                  ? "Loading products..."
                  : `${filteredProducts.length} products found`}
              </p>

              <div className="flex items-center gap-3">
                <label
                  htmlFor="sort-products"
                  className="whitespace-nowrap text-xs text-[#827b72]"
                >
                  Sort by:
                </label>

                <select
                  id="sort-products"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="min-w-0 flex-1 rounded-md border border-[#e7e0d6] bg-white px-3 py-2.5 text-xs text-[#514a40] outline-none focus:border-[#a68a63] sm:flex-none"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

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
              <div className="rounded-xl border border-red-200 bg-white px-5 py-14 text-center">
                <h3 className="text-lg font-semibold text-[#28231e]">
                  Products could not be loaded
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm text-[#827b72]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={loadProducts}
                  className="mt-6 rounded-md bg-[#30291f] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#9a7950]"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredProducts.length === 0 && (
              <div className="rounded-xl border border-[#eae5dd] bg-white px-5 py-16 text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f5f1eb] text-[#9a7950]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>
                </div>

                <h3 className="text-xl font-semibold text-[#28231e]">
                  {products.length === 0
                    ? "No Products Available"
                    : "No Matching Products"}
                </h3>

                <p className="mt-2 text-sm text-[#827b72]">
                  {products.length === 0
                    ? "Products will appear here once they are added."
                    : "Try changing your search or filter settings."}
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-md border border-[#30291f] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#30291f] transition hover:bg-[#30291f] hover:text-white"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Products Grid */}
            {!loading && !error && filteredProducts.length > 0 && (
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleProducts.map((product, index) => (
                    <ProductCard
                      key={product._id || product.id || product.slug || index}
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
                      className="min-w-48 border border-[#30291f] px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#30291f] transition duration-300 hover:bg-[#30291f] hover:text-white"
                    >
                      Load More Products
                    </button>

                    <p className="mt-3 text-[11px] text-[#928a80]">
                      Showing {visibleProducts.length} of{" "}
                      {filteredProducts.length} products
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
