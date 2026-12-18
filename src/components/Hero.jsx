
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F8F5EF]">
      {/* Full-width vertical hero image */}
      <div className="relative h-[620px] w-full sm:h-[700px] lg:h-[780px]">
        <Image
          src="/Khaas Fragrances Luxury Logo.png"
          alt="Khaas Fragrance luxury perfume collection"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Dark overlay for engraved text effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

        {/* Content over image */}
        <div className="relative z-10 flex h-full items-center px-6 sm:px-12 lg:px-20">
          <div className="max-w-3xl text-white">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.45em] text-[#D2B477] sm:text-sm">
              The Art of Luxury Fragrance
            </p>

            <h1 className="text-5xl font-light uppercase leading-[1.12] tracking-[0.12em] sm:text-6xl lg:text-8xl">
              Khaas
              <span className="mt-2 block font-semibold text-[#D2B477]">
                Fragrance
              </span>
            </h1>

            <div className="my-7 h-px w-24 bg-[#C6A15B]" />

            <h2 className="max-w-xl text-xl font-light leading-relaxed tracking-wide sm:text-2xl">
              A Fragrance That Makes You Unforgettable.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
              Discover an exclusive world of beautiful fragrances.
              Make every moment memorable with a scent that defines you.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center border border-[#C6A15B] bg-[#A17A37] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#805E29]"
              >
                Explore Collection
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center border border-white/70 bg-transparent px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#C6A15B] hover:bg-white/10"
              >
                Discover Our Story
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom caption */}
        <div className="absolute bottom-7 right-6 z-10 text-right sm:bottom-10 sm:right-12">
          <p className="text-[10px] uppercase tracking-[0.35em] text-white/80">
            Elegance in Every Drop
          </p>
        </div>
      </div>
    </section>
  );
}
