import FadeIn from "@/components/motion/FadeIn";
import Tag from "@/components/ui/Tag";
import { bio, experience, skills } from "@/lib/data";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-base">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-16">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF4D00] mb-2">
            About
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-black text-ink mb-12">
            A bit about me
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Bio */}
          <FadeIn>
            <p className="text-base leading-relaxed text-ink/70 mb-8">
              {bio.full}
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <Tag key={skill} label={skill} variant={i % 3 === 0 ? "accent" : "default"} />
              ))}
            </div>
          </FadeIn>

          {/* Experience */}
          <FadeIn delay={0.1}>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink/40 mb-6">
              Experience
            </h3>
            <div className="flex flex-col gap-6">
              {experience.map((item, i) => (
                <div key={i} className="flex items-baseline justify-between gap-4 border-b border-border pb-6 last:border-0 last:pb-0">
                  <div>
                    <p className="font-display font-bold text-ink">{item.company}</p>
                    <p className="text-sm text-ink/50 mt-0.5">{item.role}</p>
                  </div>
                  <p className="text-sm text-ink/30 whitespace-nowrap flex-shrink-0">
                    {item.start} – {item.end}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
