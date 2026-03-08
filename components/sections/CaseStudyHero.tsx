import Tag from "@/components/ui/Tag";
import { Separator } from "@/components/ui/separator";
import FadeIn from "@/components/motion/FadeIn";
import type { Project } from "@/lib/types";

interface CaseStudyHeroProps {
  project: Project;
}

export default function CaseStudyHero({ project }: CaseStudyHeroProps) {
  return (
    <section className="py-20 bg-base">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-16">
        <FadeIn>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag, i) => (
              <Tag key={i} label={tag} variant={i % 2 === 0 ? "default" : "accent"} />
            ))}
          </div>

          <h1 className="font-display font-black text-ink leading-tight mb-6 text-[2.5rem] sm:text-[3.5rem] md:text-[4.5rem] xl:text-[5.5rem]">
            {project.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/50 font-medium mb-8">
            <span>{project.company}</span>
            <span className="text-ink/20">·</span>
            <span>{project.caseStudy.role}</span>
            <span className="text-ink/20">·</span>
            <span>{project.duration}</span>
          </div>

          <Separator className="mb-10" />

          {/* Geometric hero thumbnail */}
          <div className="rounded-2xl overflow-hidden aspect-[21/9] relative">
            <svg
              className="w-full h-full"
              viewBox="0 0 1200 514"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="1200" height="514" fill={project.accentColor + "10"} />
              <circle cx="900" cy="100" r="400" fill={project.accentColor} opacity="0.12" />
              <rect x="80" y="200" width="400" height="240" fill={project.accentColor} opacity="0.8" rx="8" />
              <circle cx="1100" cy="400" r="200" stroke={project.accentColor} strokeWidth="2" fill="none" opacity="0.3" />
              <rect x="560" y="80" width="180" height="180" fill={project.accentColor} opacity="0.25" rx="4" />
              {Array.from({ length: 8 }).map((_, row) =>
                Array.from({ length: 8 }).map((_, col) => (
                  <circle
                    key={`${row}-${col}`}
                    cx={700 + col * 28}
                    cy={300 + row * 28}
                    r="2.5"
                    fill={project.accentColor}
                    opacity="0.2"
                  />
                ))
              )}
            </svg>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
