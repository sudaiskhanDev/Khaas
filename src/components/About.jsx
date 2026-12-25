import Link from "next/link";
import { Sparkles, Target, HeartHandshake } from "lucide-react";

const details = [
  {
    icon: Sparkles,
    title: "Our Collection",
    caption: "Elegant fragrances for every style.",
  },
  {
    icon: Target,
    title: "Our Focus",
    caption: "Quality, elegance, and customer satisfaction.",
  },
  {
    icon: HeartHandshake,
    title: "Our Promise",
    caption: "Helping you find your signature fragrance.",
  },
];

export default function About() {
  return (
    <section className="relative w-full overflow-hidden bg-white px-5 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-28">

      <div className="mx-auto max-w-[1440px]">

        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">

          {/* ======================================
              LEFT: CONTENT
          ====================================== */}

          <div>

            {/* EYEBROW */}

            <div className="hero-reveal hero-delay-1 flex items-center gap-3">

              <span className="h-px w-8 bg-[#B8955B]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#B8955B] sm:text-[11px]">
                Who We Are
              </p>

            </div>

            {/* H2 */}

            <h2 className="hero-reveal hero-delay-2 mt-6 text-balance font-serif text-[clamp(1.9rem,3.8vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-neutral-950 sm:mt-7">

              About{" "}

              <span className="italic text-neutral-500">
                Khaas Fragrance
              </span>

            </h2>

            {/* DIVIDER */}

            <div className="hero-divider mt-6 h-px w-14 bg-neutral-300 sm:mt-7 sm:w-16" />

            {/* DESCRIPTION */}

            <div className="hero-reveal hero-delay-3 mt-6 max-w-xl space-y-4 text-sm font-light leading-7 text-neutral-500 sm:mt-7 sm:text-base sm:leading-8">

              <p>
                Khaas Fragrance is dedicated to bringing elegant and
                captivating fragrances for every personality. We
                believe that the right fragrance adds confidence,
                expresses individuality, and makes every moment
                memorable.
              </p>

              <p>
                Explore our collection of carefully selected
                fragrances for men, women, and those who appreciate
                timeless scents.
              </p>

            </div>

            {/* DETAILS — Sepron stacked icon list */}

            <ul className="hero-reveal hero-delay-4 mt-10 space-y-6 border-t border-neutral-200 pt-8 sm:mt-12 sm:space-y-7 sm:pt-10">

              {details.map((item) => {

                const Icon = item.icon;

                return (
                  <li
                    key={item.title}
                    className="flex items-start gap-4"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5EFE3] text-[#B8955B]">
                      <Icon size={17} strokeWidth={1.6} />
                    </span>

                    <div>

                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-900 sm:text-[12px]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-[12px] leading-relaxed text-neutral-500 sm:text-[13px]">
                        {item.caption}
                      </p>

                    </div>
                  </li>
                );
              })}

            </ul>

            {/* SECONDARY LINK */}

            <div className="hero-reveal hero-delay-5 mt-10 sm:mt-12">

              <Link
                href="/about"
                className="hero-secondary-button group inline-flex items-center gap-2 border-b border-neutral-300 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-700 transition-colors duration-300 hover:border-[#B8955B] sm:text-[11px]"
              >
                Read Our Full Story

                <span className="inline-block -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                  →
                </span>
              </Link>

            </div>

          </div>

          {/* ======================================
              RIGHT: QUOTE VISUAL FRAME
              (matches Hero cream frame style)
          ====================================== */}

          <div className="kf-hero-visual relative order-last aspect-[5/6] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F5EFE3] via-[#EFE9DC] to-[#E5DAC5] sm:rounded-[2.5rem] sm:aspect-[4/3] lg:aspect-[5/6]">

            {/* Soft gold glows */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#B8955B]/20 blur-3xl"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#B8955B]/15 blur-3xl"
            />

            {/* CENTER QUOTE */}

            <div className="kf-hero-image relative flex h-full flex-col items-center justify-center px-8 py-10 text-center sm:px-12">

              <span
                aria-hidden="true"
                className="select-none font-serif text-6xl leading-none text-[#B8955B]/40"
              >
                &ldquo;
              </span>

              <p className="mt-2 max-w-md text-balance font-serif text-[clamp(1.15rem,2.2vw,1.6rem)] font-normal italic leading-snug tracking-[-0.01em] text-neutral-900">

                Fragrance is the invisible accessory
                that completes every story.

              </p>

              <span className="mt-6 block h-px w-10 bg-neutral-950/20" />

              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.34em] text-neutral-500 sm:text-[11px]">
                Khaas Fragrance
              </p>

            </div>

            {/* CORNER BADGE */}

            <span className="absolute bottom-4 right-4 rounded-full border border-neutral-950/10 bg-white/80 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-neutral-600 backdrop-blur-sm sm:bottom-6 sm:right-6 sm:px-4 sm:text-[10px]">
              Crafted With Care
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}