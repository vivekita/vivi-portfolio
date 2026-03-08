import Link from "next/link";
import MagneticButton from "@/components/motion/MagneticButton";
import { social, bio } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-base">
      {/* Geometric background — right side on desktop, full background tint on mobile */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Mobile: subtle accent tint background */}
        <div className="absolute inset-0 bg-[#FFF0EB]/30 md:hidden" />

        {/* Desktop: geometric composition on the right */}
        <svg
          className="absolute right-0 top-0 h-full w-1/2 hidden md:block"
          viewBox="0 0 600 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Large orange circle — primary shape */}
          <circle cx="480" cy="200" r="280" fill="#FF4D00" opacity="0.12" />
          {/* Solid orange rectangle — bold anchor */}
          <rect x="320" y="120" width="180" height="180" fill="#FF4D00" opacity="0.9" rx="4" />
          {/* Violet circle — secondary accent */}
          <circle cx="200" cy="500" r="160" fill="#7C3AED" opacity="0.15" />
          {/* Small solid violet square */}
          <rect x="100" y="400" width="80" height="80" fill="#7C3AED" opacity="0.8" rx="2" />
          {/* Thin orange outline rectangle */}
          <rect x="400" y="380" width="140" height="200" stroke="#FF4D00" strokeWidth="2" fill="none" rx="4" />
          {/* Dot grid */}
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 6 }).map((_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={440 + col * 24}
                cy={600 + row * 24}
                r="2"
                fill="#0F0F0F"
                opacity="0.12"
              />
            ))
          )}
          {/* Large outline circle */}
          <circle cx="540" cy="680" r="120" stroke="#FF4D00" strokeWidth="1.5" fill="none" opacity="0.4" />
        </svg>
      </div>

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 xl:px-16 py-20 md:py-0">
        <div className="max-w-[640px]">
          {/* Location tag */}
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#FF4D00]">
            Bengaluru, India
          </p>

          {/* Name — headline */}
          <h1 className="font-display font-black text-ink leading-[0.9] tracking-tight mb-6 text-[3.2rem] sm:text-[4.5rem] md:text-[5.5rem] xl:text-[7rem]">
            Vivekita<br />Banyal
          </h1>

          {/* Title */}
          <p className="font-display text-xl md:text-2xl font-semibold text-ink/60 mb-4">
            Product Designer
          </p>

          {/* Tagline */}
          <p className="text-base md:text-lg text-ink/70 mb-10 max-w-[480px] leading-relaxed">
            {bio.short}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <MagneticButton>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full bg-[#FF4D00] px-7 py-3.5 font-display text-sm font-bold text-white hover:bg-[#e04400] transition-colors"
              >
                View Work
                <span aria-hidden="true">→</span>
              </Link>
            </MagneticButton>

            {social.email ? (
              <a
                href={`mailto:${social.email}`}
                className="inline-flex items-center justify-center rounded-full px-6 py-3.5 font-display text-sm font-semibold text-ink/70 hover:text-ink hover:bg-muted transition-colors"
              >
                Get in touch
              </a>
            ) : (
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full px-6 py-3.5 font-display text-sm font-semibold text-ink/70 hover:text-ink hover:bg-muted transition-colors"
              >
                Get in touch
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
