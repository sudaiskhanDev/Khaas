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
    <section className="relative w-full overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      {/* Simple CSS Animations */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .about-fade { animation: fadeUp 0.65s ease-out both; }
        .about-d1 { animation-delay: 0.08s; }
        .about-d2 { animation-delay: 0.18s; }
        .about-d3 { animation-delay: 0.3s; }
        .about-d4 { animation-delay: 0.42s; }
      `}</style>

      <div className="mx-auto max-w-[1440px]">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ======================================
              LEFT: CONTENT (7 cols)
          ====================================== */}
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <div className="about-fade about-d1 flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#B8B2A8]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#6F6C66]">
                Who We Are
              </p>
            </div>

            {/* Heading */}
            <h2 className="about-fade about-d2 mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-[-0.025em] text-[#1A1A1A]">
              About{" "}
              <span className="font-normal text-[#6F6C66]">
                Khaas Fragrance
              </span>
            </h2>

            {/* Description */}
            <div className="about-fade about-d3 mt-5 max-w-xl space-y-3.5 text-[14px] leading-7 text-[#6F6C66] sm:text-[15px]">
              <p>
                Khaas Fragrance is dedicated to bringing elegant and
                captivating fragrances for every personality. We believe that
                the right fragrance adds confidence, expresses individuality,
                and makes every moment memorable.
              </p>
              <p>
                Explore our collection of carefully selected fragrances for
                men, women, and those who appreciate timeless scents.
              </p>
            </div>

            {/* Details list */}
            <ul className="about-fade about-d4 mt-8 space-y-5 border-t border-[#EFECE6] pt-7">
              {details.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex items-start gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F3F1ED] text-[#1A1A1A]">
                      <Icon size={16} strokeWidth={1.7} />
                    </span>
                    <div>
                      <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1A1A1A]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-[#6F6C66]">
                        {item.caption}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Link */}
            <div className="about-fade about-d4 mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-lg border border-[#E5E0D8] bg-white px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:bg-[#F3F1ED]"
              >
                Read Our Full Story
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* ======================================
              RIGHT: MINIMAL QUOTE CARD (5 cols)
          ====================================== */}
          <div className="about-fade about-d3 lg:col-span-5">
            <div className="relative flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-[#E5E0D8] bg-[#F3F1ED] px-8 py-12 text-center sm:min-h-[420px] sm:px-12">
              {/* Subtle quote mark */}
              <span
                aria-hidden="true"
                className="select-none text-5xl leading-none text-[#C9C3B8]"
              >
                &ldquo;
              </span>

              <p className="mt-2 max-w-sm text-[clamp(1.05rem,2vw,1.35rem)] font-normal leading-snug tracking-[-0.01em] text-[#1A1A1A]">
                Fragrance is the invisible accessory that completes every
                story.
              </p>

              <span className="mt-6 block h-px w-8 bg-[#C9C3B8]" />

              <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#6F6C66]">
                Khaas Fragrance
              </p>

              {/* Corner badge */}
              <span className="absolute bottom-4 right-4 rounded-md bg-[#1A1A1A] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                Crafted With Care
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}