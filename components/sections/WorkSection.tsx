import Link from "next/link";
import Tag from "@/components/ui/Tag";
import FadeIn from "@/components/motion/FadeIn";
import type { Project } from "@/lib/types";

interface WorkSectionProps {
  projects: Project[];
}

export default function WorkSection({ projects }: WorkSectionProps) {
  return (
    <section id="work" className="py-24 bg-muted">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-16">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF4D00] mb-2">
            Work
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-black text-ink mb-16">
            Selected Projects
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-6">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} delay={index * 0.1}>
              <Link
                href={`/work/${project.slug}`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-2 rounded-2xl"
              >
                <div className="flex flex-col md:flex-row rounded-2xl border border-border bg-base hover:border-[#FF4D00]/40 transition-colors duration-300 overflow-hidden">

                  {/* Color slab — left */}
                  <div
                    className="w-full md:w-64 xl:w-80 flex-shrink-0 flex items-center justify-center p-10 md:p-12"
                    style={{ backgroundColor: project.accentColor + "14" }}
                  >
                    <span
                      className="font-display text-[4rem] font-black leading-none select-none"
                      style={{ color: project.accentColor + "30" }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Content — right */}
                  <div className="flex flex-col justify-between p-8 xl:p-10 flex-1 min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="font-display text-2xl font-bold text-ink group-hover:text-[#FF4D00] transition-colors">
                          {project.title}
                        </h3>
                        <span className="text-ink/30 group-hover:text-[#FF4D00] group-hover:translate-x-1 transition-all duration-200 text-xl flex-shrink-0 mt-0.5">
                          →
                        </span>
                      </div>

                      <p className="text-sm text-ink/40 mb-4">
                        {project.company} · {project.duration}
                      </p>

                      <p className="text-sm md:text-base text-ink/70 leading-relaxed max-w-[560px]">
                        {project.caseStudy.overview || project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.tags.map((tag, i) => (
                        <Tag key={i} label={tag} variant={i % 2 === 0 ? "default" : "accent"} />
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
