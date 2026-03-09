import Image from "next/image";
import { social, bio } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero-bg.png"
        alt=""
        fill
        priority
        className="object-cover object-center"
        aria-hidden="true"
      />

      {/* Overlay so text stays readable */}
      <div className="absolute inset-0 bg-white/30" aria-hidden="true" />

      {/* Noise overlay */}
      <div className="hero-noise pointer-events-none" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 xl:px-16 py-20 flex flex-col items-center text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF4D00] mb-6">
          Bengaluru, India
        </p>

        <div className="mb-6">
          <Image
            src="/images/avatar.png"
            alt="Vivekita Banyal"
            width={64}
            height={64}
            className="rounded-xl object-cover"
          />
        </div>

        <h1 className="font-display font-black text-ink leading-[0.92] tracking-tight mb-6 text-[3rem] sm:text-[4.5rem] md:text-[6rem] xl:text-[8rem]">
          Vivekita<br />Banyal
        </h1>

        <p className="font-display text-lg md:text-xl font-medium text-ink mb-4">
          Product Designer
        </p>

        <p className="text-base text-ink/80 max-w-[480px] leading-relaxed mb-10">
          {bio.short}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-display text-sm font-bold text-white hover:bg-ink/80 transition-colors"
          >
            View Work →
          </a>
          <a
            href={`mailto:${social.email}`}
            className="text-sm font-semibold text-ink hover:text-ink/70 transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
