import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";
import { bio } from "@/lib/data";

export default function AboutStrip() {
  return (
    <section className="py-24 bg-base">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF4D00] mb-4">
              About
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-black text-ink leading-tight">
              Learning and<br />growing every day.
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-lg text-ink/70 leading-relaxed mb-8">
              {bio.full}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#FF4D00] hover:gap-3 transition-all duration-200"
            >
              Read more about me →
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
