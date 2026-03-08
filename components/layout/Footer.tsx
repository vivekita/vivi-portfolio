import Link from "next/link";
import { social } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-base">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10 xl:px-16">
        <p className="text-sm text-ink/50">
          © {year} Vivekita Banyal
        </p>
        <div className="flex items-center gap-6">
          <a
            href={social.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-ink/50 hover:text-ink transition-colors hover:scale-110 inline-block"
          >
            Behance
          </a>
          {social.linkedin && (
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink/50 hover:text-ink transition-colors hover:scale-110 inline-block"
            >
              LinkedIn
            </a>
          )}
          {social.email && (
            <a
              href={`mailto:${social.email}`}
              className="text-sm text-ink/50 hover:text-ink transition-colors"
            >
              Email
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
