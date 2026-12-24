
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const LatestProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch latest products from backend
  useEffect(() => {
    const fetchLatestProducts = async () => {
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

        // Backend already sorts products by newest first.
        // Show only the latest 4 products.
        setProducts((data.products || []).slice(0, 4));

      } catch (err) {
        console.error("Latest Products Error:", err);
        setError(err.message || "Something went wrong");

      } finally {
        setLoading(false);
      }
    };

    fetchLatestProducts();
  }, []);

  // Format price in PKR
  const formatPrice = (price) => {
    return `Rs. ${Number(price).toLocaleString("en-PK")}`;
  };

  return (
    <section className="w-full bg-[#F8F5EF] py-20 px-5 md:px-10 lg:px-16">

      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}
        <div className="text-center mb-14">

          <p className="text-sm tracking-[0.35em] uppercase text-[#A88755] mb-4">
            Discover Our Collection
          </p>

          <h2 className="text-3xl md:text-5xl font-serif text-[#25221E]">
            Latest Products
          </h2>

          <p className="text-gray-500 text-sm md:text-base mt-5 max-w-xl mx-auto">
            Explore our newest fragrance collection,
            carefully selected for your everyday elegance.
          </p>

          <div className="w-16 h-[1px] bg-[#A88755] mx-auto mt-7" />

        </div>

        {/* LOADING STATE */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse"
              >
                <div className="bg-gray-200 aspect-[4/5] rounded-sm" />

                <div className="h-4 bg-gray-200 mt-5 w-2/3" />

                <div className="h-4 bg-gray-200 mt-3 w-1/2" />
              </div>
            ))}

          </div>
        )}

        {/* ERROR STATE */}
        {!loading && error && (
          <div className="text-center py-12">

            <p className="text-red-600">
              {error}
            </p>

          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && products.length === 0 && (
          <div className="text-center py-12">

            <p className="text-gray-500">
              No products available at the moment.
            </p>

          </div>
        )}

        {/* PRODUCTS GRID */}
        {!loading && !error && products.length > 0 && (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {products.map((product) => {

              const image =
                product.mainImage ||
                product.images?.[0]?.url ||
                "";

              return (
                <div
                  key={product._id}
                  className="group"
                >

                  {/* PRODUCT IMAGE */}
                  <Link
                    href={`/products/${product.slug}`}
                    className="block relative overflow-hidden bg-[#EDE8DF] aspect-[4/5]"
                  >

                    {image ? (
                      <img
                        src={image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No Image Available
                      </div>
                    )}

                    {/* NEW LABEL */}
                    <span className="absolute top-4 left-4 bg-[#25221E] text-white text-[10px] tracking-widest uppercase px-3 py-2">
                      New Arrival
                    </span>

                  </Link>

                  {/* PRODUCT DETAILS */}
                  <div className="pt-5">

                    <p className="text-xs uppercase tracking-[0.2em] text-[#A88755] mb-2">
                      {product.brand}
                    </p>

                    <Link href={`/products/${product.slug}`}>
                      <h3 className="text-lg font-serif text-[#25221E] hover:text-[#A88755] transition-colors">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                      {product.shortDescription}
                    </p>

                    <div className="flex items-center justify-between mt-5">

                      <p className="text-base font-medium text-[#25221E]">
                        {formatPrice(product.price)}
                      </p>

                      <Link
                        href={`/products/${product.slug}`}
                        className="text-xs uppercase tracking-widest border-b border-[#A88755] pb-1 text-[#A88755] hover:text-[#25221E] hover:border-[#25221E] transition-colors"
                      >
                        View Product
                      </Link>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

        {/* VIEW ALL PRODUCTS */}
        <div className="text-center mt-14">

          <Link
            href="/products"
            className="inline-block border border-[#25221E] px-10 py-4 text-xs uppercase tracking-[0.2em] text-[#25221E] hover:bg-[#25221E] hover:text-white transition-all duration-300"
          >
            View All Products
          </Link>

        </div>

      </div>

    </section>
  );
};

export default LatestProducts;
