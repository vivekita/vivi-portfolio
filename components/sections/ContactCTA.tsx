import FadeIn from "@/components/motion/FadeIn";
import MagneticButton from "@/components/motion/MagneticButton";
import { Badge } from "@/components/ui/badge";
import { social } from "@/lib/data";

interface ContactCTAProps {
  availableForWork?: boolean;
}

export default function ContactCTA({ availableForWork = true }: ContactCTAProps) {
  return (
    <section id="contact" className="py-24 bg-base">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 xl:px-16">
        <FadeIn>
          <div
            className="relative overflow-hidden rounded-3xl"
            style={{
              backgroundImage: "url('/images/contact-bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Dark overlay for contrast */}
            <div className="absolute inset-0 bg-black/40" aria-hidden="true" />

            {/* Content */}
            <div className="relative flex flex-col items-start gap-8 px-10 py-16 md:px-16 md:py-20">
              {availableForWork && (
                <Badge className="bg-white/20 text-white border-white/40 font-semibold uppercase tracking-widest text-[10px] px-4 py-3 rounded-full backdrop-blur-md shadow-sm">
                  Open to opportunities
                </Badge>
              )}

              <h2 className="font-display font-black text-white leading-[1.2] text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] xl:text-[5rem]">
                Let&apos;s work<br />together.
              </h2>

              <MagneticButton>
                {social.email ? (
                  <a
                    href={`mailto:${social.email}`}
                    className="inline-flex items-center gap-3 font-display text-base md:text-xl font-bold text-white hover:gap-5 transition-all duration-300 group break-all min-w-0"
                  >
                    <span className="border-b-2 border-white leading-none pb-1 break-all">
                      {social.email}
                    </span>
                    <span className="text-2xl group-hover:translate-x-2 transition-transform duration-300 flex-shrink-0">→</span>
                  </a>
                ) : (
                  <p className="font-display text-xl font-bold text-white/60">
                    Email coming soon
                  </p>
                )}
              </MagneticButton>

            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
