import { social, bio } from "@/lib/data";

export default function Hero() {
  return (
    <section className="hero-gradient relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
      {/* Noise overlay */}
      <div className="hero-noise pointer-events-none" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 xl:px-16 py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF4D00] mb-6">
          Bengaluru, India
        </p>

        <h1 className="font-display font-black text-ink leading-[0.92] tracking-tight mb-6 text-[3rem] sm:text-[4.5rem] md:text-[6rem] xl:text-[8rem]">
          Vivekita<br />Banyal
        </h1>

        <p className="font-display text-lg md:text-xl font-medium text-ink/50 mb-4">
          Product Designer
        </p>

        <p className="text-base text-ink/60 max-w-[480px] leading-relaxed mb-10">
          {bio.short}
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF4D00] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#e04400] transition-colors"
          >
            View Work →
          </a>
          <a
            href={`mailto:${social.email}`}
            className="text-sm font-medium text-ink/50 hover:text-ink transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
