"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { social } from "@/lib/data";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex flex-col items-center px-4">
      {/* Floating pill */}
      <div className="w-full max-w-2xl rounded-2xl border border-white/30 bg-white/20 backdrop-blur-md shadow-lg shadow-black/5 px-5 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo.svg"
            alt="Vivekita Banyal"
            width={120}
            height={32}
            className="h-8 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-ink/70 hover:text-ink transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href={`mailto:${social.email}`}
            className="inline-flex items-center justify-center rounded-full bg-ink hover:bg-ink/80 text-white text-xs font-semibold px-4 h-8 transition-colors"
          >
            Get in touch
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-1 text-ink"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu — drops below the pill */}
      {open && (
        <div className="mt-2 w-full max-w-2xl rounded-2xl border border-white/30 bg-white/70 backdrop-blur-md shadow-lg shadow-black/5 px-6 py-6 flex flex-col gap-5">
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
