# CLAUDE.md — Vivekita Banyal Portfolio

Personal portfolio site for Vivekita Banyal, a Product Designer based in Bengaluru.
Full context: [docs/PRD.md](Docs/PRD.md) · [docs/ARCHITECTURE.md](Docs/ARCHITECTURE.md)

---

## Stack

- **Next.js 15** — App Router, static export, `generateStaticParams` for case study pages
- **TypeScript** — strict types across all components and data
- **Tailwind CSS v4** — utility classes only, design tokens in `globals.css` via `@theme`
- **shadcn/ui** — Button, Badge, Separator, Sheet, Dialog
- **Framer Motion** — all animations, scroll triggers, page transitions

Frontend only. No backend, no API routes, no database, no auth.

---

## Structure

| What | Where |
|---|---|
| Pages | `app/page.tsx`, `app/about/`, `app/work/[slug]/`, `app/illustration/` |
| Layout components | `components/layout/` — Navbar, Footer, PageWrapper |
| Section components | `components/sections/` — Hero, SelectedWork, CaseStudyBody, etc. |
| UI components | `components/ui/` — ProjectCard, Tag, plus shadcn components |
| Motion components | `components/motion/` — FadeIn, MagneticButton, PageTransition |
| All content/data | `lib/data.ts` — single source of truth |
| TypeScript types | `lib/types.ts` |
| Images | `public/images/projects/` and `public/images/illustrations/` |

---

## Conventions

- Use shadcn/ui components wherever a base component fits — don't reinvent buttons, dialogs, sheets
- Tailwind utility classes only — no custom CSS files, no inline styles
- All animations via Framer Motion — no CSS keyframes, no transition libraries
- All content comes from `lib/data.ts` — no hardcoded strings in components
- Mobile-first responsive design using Tailwind breakpoints (`md:`, `lg:`, `xl:`)
- Follow Next.js App Router conventions — server components by default, `'use client'` only when needed
- Follow `.claude/skills/frontend-design` for design implementation best practices
- Do not output code diffs or large code blocks in text responses — briefly describe what changed

---

## Content

- All copy is sourced from `Docs/content.md` — use real strings, no placeholder text
- `lib/data.ts` fields marked `// TODO` are awaiting content from Vivekita
- Components must handle empty/missing fields gracefully — hide the element, never crash

---

## Docs

| File | Purpose |
|---|---|
| `Docs/content.md` | Sourced content — name, bio, experience, projects, skills |
| `Docs/PRD.md` | Product and design requirements |
| `Docs/ARCHITECTURE.md` | Full technical architecture and component specs |
| `Docs/PLAN.md` | Phased implementation plan |
