
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[640px] w-full items-center overflow-hidden border-b border-neutral-100 bg-white text-neutral-950 sm:min-h-[700px] lg:min-h-[760px]">

      {/* Hero Container */}

      <div className="mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 sm:py-28 lg:px-20 lg:py-32">

        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">

          {/* Eyebrow */}

          <div className="hero-reveal hero-delay-1 mb-8 flex items-center gap-4 sm:mb-10">

            <span className="h-px w-8 bg-neutral-300 sm:w-12" />

            <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-neutral-500 sm:text-[11px] sm:tracking-[0.4em]">
              The Essence of Luxury
            </p>

            <span className="h-px w-8 bg-neutral-300 sm:w-12" />

          </div>

          {/* Brand Heading */}

          <h1 className="hero-heading font-serif text-[clamp(3.8rem,10vw,8.5rem)] font-medium leading-[0.95] tracking-[-0.045em]">

            <span className="hero-heading-line block">
              Khaas
            </span>

            <span className="hero-heading-line hero-heading-second mt-2 block font-normal italic tracking-[-0.025em] text-neutral-500 sm:mt-4">
              Fragrance
            </span>

          </h1>

          {/* Divider */}

          <div className="hero-divider my-8 h-px w-16 bg-neutral-300 sm:my-10 sm:w-20" />

          {/* Main Tagline */}

          <h2 className="hero-reveal hero-delay-3 max-w-2xl font-serif text-2xl font-normal leading-snug tracking-wide text-neutral-800 sm:text-3xl lg:text-4xl">

            A Fragrance That Makes You

            <span className="mt-1 block italic text-neutral-500 sm:mt-2">
              Unforgettable.
            </span>

          </h2>

          {/* Description */}

          <p className="hero-reveal hero-delay-4 mt-6 max-w-xl text-sm font-light leading-7 text-neutral-500 sm:mt-7 sm:text-base sm:leading-8">

            Discover the art of exceptional perfumery.
            Explore captivating scents that express your
            personality, elevate your presence and leave
            a lasting impression.

          </p>

          {/* Action Buttons */}

          <div className="hero-reveal hero-delay-5 mt-9 flex w-full flex-col items-center justify-center gap-5 sm:mt-11 sm:w-auto sm:flex-row">

            {/* Primary Button */}

            <Link
              href="/shop"
              className="hero-primary-button group inline-flex w-full items-center justify-center gap-4 border border-neutral-950 bg-neutral-950 px-8 py-4 text-[10px] font-medium uppercase tracking-[0.18em] text-white transition-all duration-300 sm:w-auto sm:min-w-[210px] sm:text-[11px]"
            >
              Explore Collection

              <span className="hero-button-arrow inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </Link>

            {/* Secondary Button */}

            <Link
              href="/about"
              className="hero-secondary-button group inline-flex items-center gap-2 border-b border-neutral-300 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-700 transition-all duration-300 hover:border-neutral-950 hover:text-neutral-950 sm:text-[11px]"
            >
              Discover Our Story

              <span className="inline-block translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                →
              </span>
            </Link>

          </div>

          {/* Brand Statement */}

          <div className="hero-reveal hero-delay-6 mt-16 flex flex-col items-center gap-3 border-t border-neutral-200 pt-7 sm:mt-20 sm:pt-8">

            <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-neutral-400 sm:text-[10px]">
              Created for those who stand apart
            </p>

            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-neutral-700 sm:text-[11px]">
              Elegance in Every Drop
            </p>

          </div>

        </div>
      </div>

    </section>
  );
}
