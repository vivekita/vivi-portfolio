import Link from "next/link";
import ProjectCard from "@/components/ui/ProjectCard";
import FadeIn from "@/components/motion/FadeIn";
import type { Project } from "@/lib/types";

interface SelectedWorkProps {
  projects: Project[];
}

export default function SelectedWork({ projects }: SelectedWorkProps) {
  return (
    <section className="py-24 bg-muted" id="work">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-16">
        <FadeIn>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF4D00] mb-3">
                Selected Work
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-black text-ink">
                Projects
              </h2>
            </div>
            <Link
              href="/work"
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-ink/50 hover:text-[#FF4D00] transition-colors group"
            >
              View all work
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </Link>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.1}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-10 md:hidden text-center">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink/50 hover:text-[#FF4D00] transition-colors"
            >
              View all work →
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
