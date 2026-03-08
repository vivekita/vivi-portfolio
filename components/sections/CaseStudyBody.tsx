import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import FadeIn from "@/components/motion/FadeIn";
import Tag from "@/components/ui/Tag";
import type { Project } from "@/lib/types";

interface CaseStudyBodyProps {
  project: Project;
  nextProject?: Project;
}

export default function CaseStudyBody({ project, nextProject }: CaseStudyBodyProps) {
  const cs = project.caseStudy;

  return (
    <div className="bg-base">
      <div className="mx-auto max-w-[800px] px-6 md:px-10 py-16 space-y-16">

        {/* Overview */}
        {cs.overview && (
          <FadeIn>
            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-4">Overview</h2>
              <p className="text-lg leading-relaxed text-ink/80">{cs.overview}</p>
              {cs.tools.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-6">
                  {cs.tools.map((tool, i) => (
                    <Tag key={i} label={tool} />
                  ))}
                </div>
              )}
            </section>
          </FadeIn>
        )}

        {cs.overview && cs.problem && <Separator />}

        {/* Problem */}
        {cs.problem && (
          <FadeIn>
            <section>
              <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-4">Problem</h2>
              <p className="text-lg leading-relaxed text-ink/80">{cs.problem}</p>
            </section>
          </FadeIn>
        )}

        {/* Goals */}
        {cs.goals.length > 0 && (
          <>
            <Separator />
            <FadeIn>
              <section>
                <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-4">Goals</h2>
                <ul className="space-y-3">
                  {cs.goals.map((goal, i) => (
                    <li key={i} className="flex items-start gap-3 text-ink/80">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FF4D00] flex-shrink-0" />
                      {goal}
                    </li>
                  ))}
                </ul>
              </section>
            </FadeIn>
          </>
        )}

        {/* Process */}
        {cs.process.length > 0 && (
          <>
            <Separator />
            {cs.process.map((step, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <section>
                  <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-4">
                    {step.heading}
                  </h2>
                  <p className="text-lg leading-relaxed text-ink/80 mb-6">{step.body}</p>
                  {step.images && step.images.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      {step.images.map((src, j) => (
                        <div key={j} className="relative aspect-video rounded-xl overflow-hidden bg-muted">
                          <Image src={src} alt={`${step.heading} ${j + 1}`} fill className="object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </FadeIn>
            ))}
          </>
        )}

        {/* Final designs */}
        {cs.finalImages.length > 0 && (
          <>
            <Separator />
            <FadeIn>
              <section>
                <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-6">Final Designs</h2>
                <div className="grid grid-cols-1 gap-4">
                  {cs.finalImages.map((src, i) => (
                    <div key={i} className="relative aspect-video rounded-xl overflow-hidden bg-muted">
                      <Image src={src} alt={`Final design ${i + 1}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </section>
            </FadeIn>
          </>
        )}

        {/* Outcome */}
        {cs.outcome && (
          <>
            <Separator />
            <FadeIn>
              <section>
                <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-4">Outcome</h2>
                <p className="text-lg leading-relaxed text-ink/80">{cs.outcome}</p>
              </section>
            </FadeIn>
          </>
        )}

        {/* Reflection */}
        {cs.reflection && (
          <>
            <Separator />
            <FadeIn>
              <section>
                <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-4">Reflection</h2>
                <p className="text-lg leading-relaxed text-ink/80">{cs.reflection}</p>
              </section>
            </FadeIn>
          </>
        )}

        {/* If all fields are TODO, show a note */}
        {!cs.overview && !cs.problem && cs.goals.length === 0 && (
          <FadeIn>
            <div className="rounded-2xl border-2 border-dashed border-border p-12 text-center">
              <p className="font-display text-lg font-bold text-ink/30">Case study coming soon.</p>
            </div>
          </FadeIn>
        )}

        {/* Next project CTA */}
        {nextProject && (
          <>
            <Separator />
            <FadeIn>
              <div className="text-center py-8">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/40 mb-4">Next Project</p>
                <Link
                  href={`/work/${nextProject.slug}`}
                  className="font-display text-3xl md:text-4xl font-black text-ink hover:text-[#FF4D00] transition-colors inline-flex items-center gap-3"
                >
                  {nextProject.title} →
                </Link>
              </div>
            </FadeIn>
          </>
        )}
      </div>
    </div>
  );
}
