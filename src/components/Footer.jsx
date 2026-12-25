import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "About Us", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

const supportLinks = [
  { name: "FAQs", href: "/faq" },
  { name: "Shipping Policy", href: "/shipping-policy" },
  { name: "Return Policy", href: "/return-policy" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const whatsappNumber = "923129169799";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <footer className="relative w-full bg-[#14120F] text-white">

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">

        {/* ======================================
            MAIN GRID
        ====================================== */}

        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.08] py-14 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 sm:py-16 lg:grid-cols-12 lg:gap-x-8 lg:py-20">

          {/* ======================================
              BRAND
          ====================================== */}

          <div className="sm:col-span-2 lg:col-span-4">

            <Link
              href="/"
              className="inline-flex flex-col items-start leading-none"
              aria-label="Khaas Fragrance Home"
            >
              <span className="font-serif text-[26px] font-semibold tracking-[0.02em] text-white sm:text-[28px]">
                Khaas
              </span>

              <span className="mt-1.5 text-[8px] font-medium uppercase tracking-[0.42em] text-neutral-400 sm:text-[9px]">
                Fragrance
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm font-light leading-7 text-neutral-400">
              Discover elegant and captivating fragrances that express
              your personality and make every moment memorable.
            </p>

            {/* Gold underline detail */}

            <span className="mt-6 block h-px w-12 bg-[#B8955B]" />

          </div>

          {/* ======================================
              QUICK LINKS
          ====================================== */}

          <nav
            aria-label="Quick links"
            className="lg:col-span-2"
          >

            <h3 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B8955B] sm:text-[11px]">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">

              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors duration-200 hover:text-[#B8955B]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

            </ul>

          </nav>

          {/* ======================================
              CUSTOMER SUPPORT
          ====================================== */}

          <nav
            aria-label="Customer support"
            className="lg:col-span-3"
          >

            <h3 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B8955B] sm:text-[11px]">
              Customer Support
            </h3>

            <ul className="mt-5 space-y-3">

              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors duration-200 hover:text-[#B8955B]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

            </ul>

          </nav>

          {/* ======================================
              CONTACT
          ====================================== */}

          <div className="lg:col-span-3">

            <h3 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B8955B] sm:text-[11px]">
              Get In Touch
            </h3>

            <ul className="mt-5 space-y-5 text-sm">

              <li>

                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  Email
                </span>

                <span className="mt-1 block text-neutral-300">
                  [Your Email Address]
                </span>

              </li>

              <li>

                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  WhatsApp
                </span>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-neutral-300 transition-colors duration-200 hover:text-[#B8955B]"
                >
                  {whatsappNumber}
                </a>

              </li>

              <li>

                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  Location
                </span>

                <span className="mt-1 block text-neutral-300">
                  Pakistan
                </span>

              </li>

            </ul>

          </div>

        </div>

        {/* ======================================
            BOTTOM BAR
        ====================================== */}

        <div className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row sm:gap-4">

          <p className="text-center text-xs text-neutral-500 sm:text-left">
            © {currentYear} Khaas Fragrance. All Rights Reserved.
          </p>

          <p className="text-xs text-neutral-500">
            Crafted with elegance.
          </p>

        </div>

      </div>

    </footer>
  );
}