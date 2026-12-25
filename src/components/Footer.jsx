
import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#171613] text-white">

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Information */}
          <div>
            <h2 className="text-2xl font-serif tracking-wide">
              Khaas <span className="text-[#B08D57]">Fragrance</span>
            </h2>

            <p className="text-gray-400 text-sm leading-7 mt-5 max-w-xs">
              Discover elegant and captivating fragrances that express
              your personality and make every moment memorable.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-[#B08D57] transition">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/shop" className="hover:text-[#B08D57] transition">
                  Shop
                </Link>
              </li>

              <li>
                <Link href="/#about" className="hover:text-[#B08D57] transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/#contact" className="hover:text-[#B08D57] transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/faq" className="hover:text-[#B08D57] transition">
                  FAQs
                </Link>
              </li>

              <li>
                <Link href="/shipping-policy" className="hover:text-[#B08D57] transition">
                  Shipping Policy
                </Link>
              </li>

              <li>
                <Link href="/return-policy" className="hover:text-[#B08D57] transition">
                  Return Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Get In Touch
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <span className="block text-white mb-1">Email</span>
                [Your Email Address]
              </li>

              <li>
                <span className="block text-white mb-1">WhatsApp</span>
                [Your WhatsApp Number]
              </li>

              <li>
                <span className="block text-white mb-1">Location</span>
                Pakistan
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} Khaas Fragrance. All Rights Reserved.
          </p>

          <p className="text-xs text-gray-500">
            Crafted with elegance.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
