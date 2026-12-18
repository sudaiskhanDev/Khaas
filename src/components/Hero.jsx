
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-[#F8F5EF]">
      <div className="relative h-[620px] min-h-[620px] w-full sm:h-[720px] lg:h-[820px]">

        {/* Your Actual Public Folder Image */}
        <Image
          src="/Khaas%20Fragrances%20Luxury%20Logo.png"
          alt="Khaas Fragrance Luxury"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17120D]/80 via-[#17120D]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

        {/* Elegant Frame */}
        <div className="pointer-events-none absolute inset-4 z-10 border border-white/25 sm:inset-7 lg:inset-9" />

        {/* Hero Content */}
        <div className="relative z-20 mx-auto flex h-full max-w-[1440px] items-center px-8 sm:px-14 lg:px-24">
          <div className="max-w-3xl text-white">

            {/* Brand Intro */}
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-12 bg-[#C6A15B]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.42em] text-[#E1C58F] sm:text-xs">
                The Essence of Luxury
              </p>
            </div>

            {/* Main Heading */}
            <h1 className="font-serif text-5xl font-medium uppercase leading-[1.05] tracking-[0.10em] drop-shadow-lg sm:text-7xl lg:text-[100px]">
              Khaas
              <span className="mt-3 block font-normal italic tracking-[0.04em] text-[#D6B475]">
                Fragrance
              </span>
            </h1>

            {/* Gold Divider */}
            <div className="my-8 flex items-center gap-3">
              <span className="h-[2px] w-16 bg-[#C6A15B]" />
              <span className="h-1.5 w-1.5 rotate-45 border border-[#C6A15B]" />
              <span className="h-px w-10 bg-white/50" />
            </div>

            {/* Tagline */}
            <h2 className="max-w-2xl font-serif text-2xl leading-snug tracking-wide sm:text-3xl lg:text-[38px]">
              A Fragrance That Makes You
              <span className="block italic text-[#D6B475]">
                Unforgettable.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-lg text-sm font-light leading-8 tracking-wide text-white/85 sm:text-base">
              Discover the art of exceptional perfumery.
              Explore captivating scents that express your
              personality, elevate your presence and leave
              a lasting impression.
            </p>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-4 border border-[#C6A15B] bg-[#987137] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition-all duration-300 hover:bg-[#795925] sm:text-xs"
              >
                Explore Collection
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/about"
                className="border-b border-white/60 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:border-[#D6B475] hover:text-[#D6B475] sm:text-xs"
              >
                Discover Our Story
              </Link>
            </div>

            {/* Bottom Brand Detail */}
            <div className="mt-12 flex items-center gap-4">
              <span className="h-9 w-px bg-[#C6A15B]" />
              <div>
                <p className="text-[9px] uppercase tracking-[0.3em] text-white/60">
                  Created for those who stand apart
                </p>
                <p className="mt-1 text-xs font-medium tracking-[0.2em] text-[#D6B475]">
                  ELEGANCE IN EVERY DROP
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Right Detail */}
        <div className="absolute bottom-14 right-14 z-20 hidden text-right md:block">
          <p className="font-serif text-2xl italic text-white/90">
            Simply Khaas.
          </p>
          <div className="ml-auto mt-3 h-px w-16 bg-[#C6A15B]" />
          <p className="mt-3 text-[9px] uppercase tracking-[0.3em] text-white/60">
            Luxury · Identity · Elegance
          </p>
        </div>

      </div>
    </section>
  );
}
