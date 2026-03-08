import { Metadata } from "next";
import ExperienceTimeline from "@/components/sections/ExperienceTimeline";
import SkillsGrid from "@/components/sections/SkillsGrid";
import ContactCTA from "@/components/sections/ContactCTA";
import FadeIn from "@/components/motion/FadeIn";
import { experience, skills, bio } from "@/lib/data";

export const metadata: Metadata = {
  title: "About — Vivekita Banyal",
  description: "Product Designer based in Bengaluru. Learning and growing every day.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-base">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-16 py-20">

        {/* Header */}
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF4D00] mb-4">About</p>
          <h1 className="font-display text-5xl md:text-6xl font-black text-ink mb-12 max-w-[640px] leading-tight">
            Product Designer.<br />Based in Bengaluru.
          </h1>
        </FadeIn>

        {/* Bio */}
        <FadeIn delay={0.1}>
          <div className="max-w-[640px] mb-20">
            <p className="text-lg leading-relaxed text-ink/70">
              {bio.full}
            </p>
          </div>
        </FadeIn>

        {/* Experience */}
        <FadeIn delay={0.1}>
          <div className="mb-20">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-8">
              Experience
            </h2>
            <ExperienceTimeline experience={experience} />
          </div>
        </FadeIn>

        {/* Skills */}
        <FadeIn delay={0.1}>
          <div className="mb-0">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-8">
              Skills
            </h2>
            <SkillsGrid skills={skills} />
          </div>
        </FadeIn>
      </div>

      <ContactCTA availableForWork={true} />
    </div>
  );
}
