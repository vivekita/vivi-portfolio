import IllustrationGallery from "@/components/sections/IllustrationGallery";
import FadeIn from "@/components/motion/FadeIn";
import { illustrations } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Illustration — Vivekita Banyal",
  description: "Illustration work by Vivekita Banyal — a visual language beyond UI.",
};

export default function IllustrationPage() {
  return (
    <div className="min-h-screen bg-base">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-16 py-20">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF4D00] mb-4">
            Illustration
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-black text-ink mb-4">
            Visual Work
          </h1>
          <p className="text-lg text-ink/50 mb-16 max-w-[480px]">
            A visual language beyond UI — illustrations, graphic work, and personal projects.
          </p>
        </FadeIn>

        <IllustrationGallery illustrations={illustrations} />
      </div>
    </div>
  );
}
