"use client";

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
      {/* Simple CSS Animations */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .anim-fade { animation: fadeUp 0.65s ease-out both; }
        .anim-d1 { animation-delay: 0.08s; }
        .anim-d2 { animation-delay: 0.2s; }
        .anim-d3 { animation-delay: 0.32s; }
        .anim-d4 { animation-delay: 0.45s; }
      `}</style>

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* ================= CLEAN FULL-WIDTH BRANDING HERO ================= */}
        <div className="flex flex-col items-center py-16 text-center sm:py-20 lg:py-28">
          {/* Eyebrow */}
          <div className="anim-fade anim-d1 flex items-center gap-3">
            <span className="h-px w-6 bg-[#B8B2A8]" />
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F6C66]">
              The Essence of Luxury
            </p>
            <span className="h-px w-6 bg-[#B8B2A8]" />
          </div>

          {/* Brand Wordmark */}
          <h1 className="anim-fade anim-d2 mt-6 text-[clamp(2.75rem,7vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-[#1A1A1A]">
            Khaas{" "}
            <span className="font-normal text-[#6F6C66]">
              Fragrance
            </span>
          </h1>

          {/* Headline */}
          <p className="anim-fade anim-d3 mt-5 max-w-2xl text-[clamp(1.15rem,2.4vw,1.75rem)] font-normal leading-snug text-[#3A3835]">
            Khushbu Jo Pehchaan Bany —{" "}
            <span className="italic text-[#6F6C66]">Unforgettable.</span>
          </p>

          {/* Description */}
          <p className="anim-fade anim-d3 mt-5 max-w-xl text-[14px] font-normal leading-7 text-[#6F6C66] sm:text-[15px]">
            Discover the art of exceptional perfumery. Explore captivating
            scents that express your personality, elevate your presence and
            leave a lasting impression.
          </p>

          {/* CTAs */}
          <div className="anim-fade anim-d4 mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#1A1A1A] px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-all duration-200 hover:bg-[#333333]"
            >
              Explore Collection
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/about"
              className="border-b border-[#C9C3B8] pb-1 text-[12px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]"
            >
              Discover Our Story
            </Link>
          </div>
        </div>

        {/* ================= FULL-WIDTH PILLARS STRIP ================= */}
        <div className="anim-fade anim-d4 border-t border-[#EFECE6] py-9 sm:py-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center justify-center gap-3.5 sm:justify-start"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F3F1ED] text-[#1A1A1A]">
                    <Icon size={17} strokeWidth={1.7} />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1A1A1A]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#6F6C66]">
                      {item.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}