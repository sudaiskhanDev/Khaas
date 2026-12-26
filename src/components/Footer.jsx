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

// Minimal WhatsApp SVG (consistent with NavBar)
const WhatsAppIcon = ({ size = 15 }) => (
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

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const whatsappNumber = "923129169799";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <footer className="relative w-full border-t border-[#E5E0D8] bg-[#F3F1ED] text-[#1A1A1A]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* ======================================
            MAIN GRID
        ====================================== */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#E5E0D8] py-14 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 sm:py-16 lg:grid-cols-12 lg:gap-x-8 lg:py-16">
          {/* BRAND */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-baseline gap-1.5"
              aria-label="Khaas Fragrance Home"
            >
              <span className="text-[22px] font-semibold tracking-[-0.02em] text-[#1A1A1A]">
                Khaas
              </span>
              <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#6F6C66]">
                Fragrance
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-[14px] leading-6 text-[#6F6C66]">
              Discover elegant and captivating fragrances that express your
              personality and make every moment memorable.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1A1A1A] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#333333]"
            >
              <WhatsAppIcon size={14} />
              Chat on WhatsApp
            </a>
          </div>

          {/* QUICK LINKS */}
          <nav aria-label="Quick links" className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1A1A]">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#6F6C66] transition-colors duration-200 hover:text-[#1A1A1A]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* CUSTOMER SUPPORT */}
          <nav aria-label="Customer support" className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1A1A]">
              Customer Support
            </h3>

            <ul className="mt-4 space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#6F6C66] transition-colors duration-200 hover:text-[#1A1A1A]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* CONTACT */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A1A1A]">
              Get In Touch
            </h3>

            <ul className="mt-4 space-y-4 text-[14px]">
              <li>
                <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A8680]">
                  Email
                </span>
                <span className="mt-0.5 block text-[#3A3835]">
                  [Your Email Address]
                </span>
              </li>

              <li>
                <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A8680]">
                  WhatsApp
                </span>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block text-[#3A3835] transition-colors hover:text-[#1A1A1A]"
                >
                  {whatsappNumber}
                </a>
              </li>

              <li>
                <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A8680]">
                  Location
                </span>
                <span className="mt-0.5 block text-[#3A3835]">Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ======================================
            BOTTOM BAR
        ====================================== */}
        <div className="flex flex-col items-center justify-between gap-2 py-6 sm:flex-row sm:gap-4">
          <p className="text-center text-[12px] text-[#6F6C66] sm:text-left">
            © {currentYear} Khaas Fragrance. All Rights Reserved.
          </p>

          <p className="text-[12px] text-[#8A8680]">
            Crafted with elegance.
          </p>
        </div>
      </div>
    </footer>
  );
}