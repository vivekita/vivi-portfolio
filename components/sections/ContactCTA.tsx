import FadeIn from "@/components/motion/FadeIn";
import MagneticButton from "@/components/motion/MagneticButton";
import { Badge } from "@/components/ui/badge";
import { social } from "@/lib/data";

interface ContactCTAProps {
  availableForWork?: boolean;
}

export default function ContactCTA({ availableForWork = true }: ContactCTAProps) {
  return (
    <section id="contact" className="py-24 bg-[#FFF0EB]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-16">
        <FadeIn>
          <div className="flex flex-col items-start gap-8">
            {availableForWork && (
              <Badge className="bg-[#FF4D00]/10 text-[#FF4D00] border-[#FF4D00]/20 font-semibold uppercase tracking-widest text-[10px] px-3 py-1.5 rounded-full">
                Open to opportunities
              </Badge>
            )}

            <h2 className="font-display font-black text-ink leading-tight text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] xl:text-[5rem]">
              Let&apos;s work<br />together.
            </h2>

            <MagneticButton>
              {social.email ? (
                <a
                  href={`mailto:${social.email}`}
                  className="inline-flex items-center gap-3 font-display text-base md:text-xl font-bold text-[#FF4D00] hover:gap-5 transition-all duration-300 group break-all min-w-0"
                >
                  <span className="border-b-2 border-[#FF4D00] leading-none pb-1 break-all">
                    {social.email}
                  </span>
                  <span className="text-2xl group-hover:translate-x-2 transition-transform duration-300 flex-shrink-0">→</span>
                </a>
              ) : (
                <p className="font-display text-xl font-bold text-ink/40">
                  Email coming soon
                </p>
              )}
            </MagneticButton>

            <div className="flex items-center gap-6 mt-2">
              <a
                href={social.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-ink/60 hover:text-ink transition-colors hover:scale-105 inline-block"
              >
                Behance
              </a>
              {social.linkedin && (
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-ink/60 hover:text-ink transition-colors hover:scale-105 inline-block"
                >
                  LinkedIn
                </a>
              )}
              {social.medium && (
                <a
                  href={social.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-ink/60 hover:text-ink transition-colors hover:scale-105 inline-block"
                >
                  Medium
                </a>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
