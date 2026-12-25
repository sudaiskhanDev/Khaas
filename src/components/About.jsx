
import React from "react";

const About = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B08D57] mb-3">
            Who We Are
          </p>

          <h2 className="text-3xl md:text-4xl font-serif text-[#222222]">
            About Khaas Fragrance
          </h2>

          <div className="w-16 h-[2px] bg-[#B08D57] mx-auto mt-5"></div>
        </div>

        {/* Description */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-600 text-base md:text-lg leading-8">
            Khaas Fragrance is dedicated to bringing elegant and captivating
            fragrances for every personality. We believe that the right
            fragrance adds confidence, expresses individuality, and makes
            every moment memorable.
          </p>

          <p className="text-gray-600 text-base leading-8 mt-5">
            Explore our collection of carefully selected fragrances for men,
            women, and those who appreciate timeless scents.
          </p>
        </div>

        {/* Basic Details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-14 pt-8 border-t border-gray-200">

          <div className="text-center">
            <h3 className="text-lg font-semibold text-[#222222]">
              Our Collection
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Elegant fragrances for every style.
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-lg font-semibold text-[#222222]">
              Our Focus
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Quality, elegance, and customer satisfaction.
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-lg font-semibold text-[#222222]">
              Our Promise
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Helping you find your signature fragrance.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
