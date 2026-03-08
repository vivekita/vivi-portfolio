import FadeIn from "@/components/motion/FadeIn";
import type { Experience } from "@/lib/types";

interface ExperienceTimelineProps {
  experience: Experience[];
}

export default function ExperienceTimeline({ experience }: ExperienceTimelineProps) {
  return (
    <div className="relative">
      {/* Left border line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-[#FF4D00]/20 hidden md:block" />

      <div className="space-y-8">
        {experience.map((item, index) => (
          <FadeIn key={index} delay={index * 0.05}>
            <div className="md:pl-8 relative">
              {/* Dot on the line */}
              <div className="absolute left-0 top-1.5 -translate-x-1/2 w-2 h-2 rounded-full bg-[#FF4D00] hidden md:block" />

              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 md:gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{item.company}</h3>
                  <p className="text-sm font-medium text-ink/60 mt-0.5">{item.role}</p>
                  {item.description && (
                    <p className="text-sm text-ink/40 mt-1">{item.description}</p>
                  )}
                </div>
                <p className="text-sm font-medium text-ink/40 whitespace-nowrap flex-shrink-0">
                  {item.start} – {item.end}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
