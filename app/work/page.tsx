import ProjectCard from "@/components/ui/ProjectCard";
import FadeIn from "@/components/motion/FadeIn";
import { projects } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work — Vivekita Banyal",
  description: "Selected product design work by Vivekita Banyal.",
};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-base">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-16 py-20">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF4D00] mb-4">
            Work
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-black text-ink mb-16">
            Selected Projects
          </h1>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.1}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
