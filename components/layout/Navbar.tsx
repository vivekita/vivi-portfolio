"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { social } from "@/lib/data";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-base/90 backdrop-blur-sm border-b border-border">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 md:px-10 xl:px-16">
        {/* Logo */}
        <Link href="/" className="font-display text-base font-bold text-ink tracking-tight hover:text-[#FF4D00] transition-colors">
          Vivekita Banyal
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-ink/60 hover:text-ink transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href={`mailto:${social.email}`}
            className="inline-flex items-center justify-center rounded-full bg-[#FF4D00] hover:bg-[#e04400] text-white text-sm font-semibold px-5 h-9 transition-colors"
          >
            Get in touch
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 -mr-2 text-ink"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-base px-6 py-6 flex flex-col gap-5">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-xl font-display font-bold text-ink hover:text-[#FF4D00] transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href={`mailto:${social.email}`}
            className="mt-2 text-sm text-ink/50 hover:text-ink transition-colors"
          >
            {social.email}
          </a>
        </div>
      )}
    </header>
  );
}
