import Link from "next/link";
import { Sparkles, Droplets, Award } from "lucide-react";

const pillars = [
  {
    icon: Sparkles,
    title: "Signature Scents",
    caption: "Crafted to stand apart",
  },
  {
    icon: Droplets,
    title: "Lasting Impressions",
    caption: "Elegance in every drop",
  },
  {
    icon: Award,
    title: "Premium Quality",
    caption: "Made for the discerning",
  },
];

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white">

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">

        {/* ======================================
            SPLIT — VISUAL + CONTENT
        ====================================== */}

        <div className="grid items-center gap-10 py-10 sm:gap-12 sm:py-14 lg:grid-cols-2 lg:gap-14 lg:py-20 xl:gap-20">

          {/* ======================================
              LEFT: VISUAL FRAME
              (mobile: order-2 — comes after content;
               desktop: order-1 — appears left like Sepron)
          ====================================== */}

          <div className="kf-hero-visual relative order-2 aspect-[5/6] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F5EFE3] via-[#EFE9DC] to-[#E5DAC5] sm:rounded-[2.5rem] lg:order-1">

            {/* Soft gold glows */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#B8955B]/20 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#B8955B]/15 blur-3xl"
            />

            {/* Center brand composition
                (Swap this block with a real product <img> later
                 if you want a photographic hero instead) */}

            <div className="kf-hero-image relative flex h-full flex-col items-center justify-center px-6 py-8 text-center">

              <span className="block h-px w-10 bg-neutral-950/25" />

              <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.42em] text-neutral-500 sm:text-[10px]">
                Signature Collection
              </p>

              <p className="mt-4 font-serif text-[3.5rem] font-medium italic leading-none tracking-[-0.02em] text-neutral-950 sm:text-[4.5rem] lg:text-[5rem]">
                Khaas
              </p>

              <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.42em] text-neutral-500 sm:text-[11px]">
                Fragrance
              </p>

              <span className="mt-5 block h-px w-10 bg-neutral-950/25" />

              <p className="mt-5 max-w-[160px] text-[11px] font-light italic leading-relaxed text-neutral-500 sm:max-w-[180px] sm:text-[12px]">
                Elegance in every drop.
              </p>

            </div>

            {/* Corner badges */}

            <span className="absolute left-4 top-4 rounded-full border border-neutral-950/10 bg-white/80 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-neutral-600 backdrop-blur-sm sm:left-6 sm:top-6 sm:px-4 sm:text-[10px]">
              Est. 2024
            </span>

            <span className="absolute bottom-4 right-4 rounded-full border border-neutral-950/10 bg-white/80 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-neutral-600 backdrop-blur-sm sm:bottom-6 sm:right-6 sm:px-4 sm:text-[10px]">
              Luxury Scents
            </span>

          </div>

          {/* ======================================
              RIGHT: CONTENT
              (mobile: order-1 — shown first;
               desktop: order-2 — appears right like Sepron)
          ====================================== */}

          <div className="order-1 lg:order-2">

            {/* EYEBROW */}

            <div className="hero-reveal hero-delay-1 flex items-center gap-3">

              <span className="h-px w-8 bg-[#B8955B]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#B8955B] sm:text-[11px]">
                The Essence of Luxury
              </p>

            </div>

            {/* H1 */}

            <h1 className="hero-heading mt-6 text-balance font-serif text-[clamp(1.75rem,3.8vw,3rem)] font-medium leading-[1.08] tracking-[-0.02em] text-neutral-950 sm:mt-8">

              <span className="hero-heading-line block">
                Khushbu Jo Pehchaan Bany
              </span>

              <span className="hero-heading-line hero-heading-second mt-2 block italic text-neutral-500">
                Unforgettable.
              </span>

            </h1>

            {/* DIVIDER */}

            <div className="hero-divider mt-6 h-px w-14 bg-neutral-300 sm:mt-8 sm:w-16" />

            {/* DESCRIPTION */}

            <p className="hero-reveal hero-delay-4 mt-6 max-w-md text-sm font-light leading-7 text-neutral-500 sm:mt-7 sm:text-base sm:leading-8">

              Discover the art of exceptional perfumery.
              Explore captivating scents that express your
              personality, elevate your presence and leave
              a lasting impression.

            </p>

            {/* CTAs */}

            <div className="hero-reveal hero-delay-5 mt-8 flex flex-col items-stretch gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-6">

              <Link
                href="/shop"
                className="hero-primary-button group inline-flex items-center justify-center gap-3 rounded-full border border-neutral-950 bg-neutral-950 px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 sm:px-8 sm:py-4 sm:text-[11px]"
              >
                Explore Collection

                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>

              <Link
                href="/about"
                className="hero-secondary-button group inline-flex items-center justify-center gap-2 border-b border-neutral-300 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-700 transition-colors duration-300 sm:pb-2 sm:text-[11px]"
              >
                Discover Our Story

                <span className="inline-block -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                  →
                </span>
              </Link>

            </div>

          </div>
        </div>

        {/* ======================================
            PILLARS STRIP (Sepron "OUR BENEFITS" style)
        ====================================== */}

        <div className="hero-reveal hero-delay-6 border-t border-neutral-200 py-10 sm:py-12 lg:py-14">

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-8">

            {pillars.map((pillar) => {

              const Icon = pillar.icon;

              return (
                <div
                  key={pillar.title}
                  className="flex flex-col"
                >

                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5EFE3] text-[#B8955B]">
                    <Icon size={16} strokeWidth={1.6} />
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-900 sm:text-[12px]">
                    {pillar.title}
                  </p>

                  <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-500 sm:text-[12px]">
                    {pillar.caption}
                  </p>

                </div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}