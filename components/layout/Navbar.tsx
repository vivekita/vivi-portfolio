"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { social } from "@/lib/data";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/illustration", label: "Illustration" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-base/90 backdrop-blur-sm border-b border-border">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 md:px-10 xl:px-16">
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-lg font-bold text-ink tracking-tight hover:text-[#FF4D00] transition-colors"
        >
          Vivekita Banyal
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "relative text-sm font-medium text-ink/70 hover:text-ink transition-colors",
                "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#FF4D00]",
                "after:transition-all after:duration-300",
                pathname === href
                  ? "text-ink after:w-full"
                  : "after:w-0 hover:after:w-full"
              )}
            >
              {label}
            </Link>
          ))}
          {social.email ? (
            <a
              href={`mailto:${social.email}`}
              className="inline-flex items-center justify-center rounded-full bg-[#FF4D00] hover:bg-[#e04400] text-white text-sm font-medium px-5 h-8 transition-colors"
            >
              Get in touch
            </a>
          ) : (
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-full bg-[#FF4D00] hover:bg-[#e04400] text-white text-sm font-medium px-5 h-8 transition-colors"
            >
              Get in touch
            </Link>
          )}
        </nav>

        {/* Mobile Nav */}
        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open menu"
                className="md:hidden"
              />
            }
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(18rem,85vw)] bg-base">
            <SheetTitle className="font-display text-base font-bold text-ink mb-8">
              Menu
            </SheetTitle>
            <nav className="flex flex-col gap-6 mt-4">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "text-2xl font-display font-bold transition-colors",
                    pathname === href ? "text-[#FF4D00]" : "text-ink hover:text-[#FF4D00]"
                  )}
                >
                  {label}
                </Link>
              ))}
              <div className="mt-4 pt-4 border-t border-border">
                {social.email ? (
                  <a
                    href={`mailto:${social.email}`}
                    className="text-sm text-ink/60 hover:text-ink transition-colors"
                  >
                    {social.email}
                  </a>
                ) : (
                  <span className="text-sm text-ink/40">Email coming soon</span>
                )}
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
