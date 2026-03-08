# Implementation Plan
## Vivekita Banyal — Portfolio Website

**Stack:** Next.js 15 · TypeScript · Tailwind CSS v4 · shadcn/ui · Framer Motion
**Aesthetic direction:** Bold and expressive · Light theme · Vibrant saturated palette · Geometric abstraction · Playful motion
**Skill applied:** frontend-design — commit to a distinctive aesthetic, avoid generic AI patterns, every detail intentional

---

## Phase 1 — Foundation

**What gets built:**
- `app/globals.css` — Tailwind v4 `@theme` block with all design tokens: colors (base, accent, accent-2, tints), font families, spacing scale, border radius
- `app/layout.tsx` — root layout with `next/font` loading (Space Grotesk + Be Vietnam Pro), global metadata (title, description), body base classes
- `app/page.tsx` — temporary bare-bones placeholder (just renders a heading so the shell is verifiable)
- `components/layout/PageWrapper.tsx` — max-width container with consistent horizontal padding

**Font choices (applying frontend-design skill — avoid generic defaults):**
- Display/headings: **Space Grotesk** — geometric, distinctive, not Inter
- Body: **Be Vietnam Pro** — clean but characterful, warm at body size
- Both loaded via `next/font/google` — zero FOIT, self-hosted at build time

**Color tokens to define in `@theme`:**
```
--color-base:        #FFFFFF
--color-ink:         #0F0F0F
--color-accent:      #FF4D00   (electric orange-red — bold, ownable, not "Figma blue")
--color-accent-2:    #7C3AED   (deep violet — complementary, rich)
--color-accent-tint: #FFF0EB   (warm orange tint for section backgrounds)
--color-muted:       #F5F5F3   (off-white for alternate sections)
```
*(Accent colors are proposals — adjust when Vivekita confirms her preference)*

**Depends on:** Nothing — this is the foundation.

**Verify:**
- `npm run dev` runs without errors
- `localhost:3000` shows the placeholder page with correct fonts loading (check DevTools → Network → Font)
- Tailwind tokens visible in browser computed styles
- No TypeScript errors (`npm run build`)

---

## Phase 2 — Content Data

**What gets built:**
- `lib/types.ts` — all TypeScript interfaces: `Project`, `ProcessStep`, `Experience`, `Illustration`, `SocialLinks`
- `lib/data.ts` — populated with real content from `Docs/content.md`:
  - `projects[]` — RevRag AI and Getogether with all known fields; `// TODO` on case study details still pending from Vivekita
  - `experience[]` — all 4 roles (Revrag, Inkle, Fanstan, Allround) with correct dates
  - `skills[]` — all 7 skills
  - `illustrations[]` — empty array until assets provided
  - `social{}` — Behance and Medium URLs populated; email and LinkedIn marked `// TODO`
- `public/images/projects/` — directory created; placeholder color-block PNGs for each project (so cards render without broken images)

**Depends on:** Phase 1 (needs TypeScript config in place)

**Verify:**
- Import `projects` and `experience` in a page and `console.log` — confirm shapes match types with no TS errors
- No `any` types anywhere in `lib/`
- `npm run build` passes cleanly

---

## Phase 3 — Shared Components

**What gets built:**
- `components/layout/Navbar.tsx` — fixed top nav, logo (name), links (Work · Illustration · About), "Get in touch" CTA button; mobile hamburger triggers shadcn `Sheet` drawer; active route highlighted via `usePathname()`
- `components/layout/Footer.tsx` — single row: name + year left, Behance · LinkedIn · Email links right; stacks on mobile
- `components/motion/FadeIn.tsx` — scroll-triggered entrance wrapper: `motion.div` + `useInView`, respects `useReducedMotion()`
- `components/motion/PageTransition.tsx` — `AnimatePresence mode="wait"` fade between routes, keyed to pathname
- `components/motion/MagneticButton.tsx` — cursor-pull spring effect on primary CTAs; disabled on touch/reduced-motion
- `components/ui/Tag.tsx` — uppercase pill label: accent tint background, accent text, wide tracking
- Updates `app/layout.tsx` to include Navbar, Footer, and PageTransition

**shadcn used:** `Sheet` (mobile nav), `Button` (nav CTA)

**Depends on:** Phase 1 (tokens), Phase 2 (social data for Footer/Navbar)

**Verify:**
- Nav renders on every page, links work, active state highlights correctly
- Mobile: hamburger opens Sheet drawer with all links
- Footer visible on all pages
- `FadeIn` wrapper animates children on scroll (test by wrapping a `<p>` on the placeholder home page)
- `npm run build` — no errors

---

## Phase 4A — Hero Section

**What gets built:**
- `components/sections/Hero.tsx` — full-viewport section with:
  - Left (60%): Name in display size (`text-7xl md:text-8xl xl:text-9xl`), title, location, tagline, two CTAs
  - Right (40%): Abstract geometric SVG composition — layered circles, rectangles, and offset shapes in accent colors; built with inline SVG, not images
  - Mobile: single column, geometry becomes a subtle background tint
- Primary CTA: `<MagneticButton>` → links to `/work`
- Secondary CTA: `<Button variant="ghost">` → `mailto:` (empty for now)
- Wired into `app/page.tsx`

**Design notes (frontend-design skill):**
- Name should feel like a statement, not a label — oversized, tight tracking (`tracking-tight`), heavy weight (`font-black`)
- Geometric shapes must feel designed, not decorative — structured abstraction, not random blobs
- The orange accent (`--color-accent`) dominates the geometry; violet is secondary

**Depends on:** Phase 1 (tokens), Phase 3 (MagneticButton, layout shell)

**Verify:**
- Hero fills full viewport height on desktop and mobile
- SVG geometry renders correctly at all viewport widths
- Both CTAs are functional links
- Fonts look correct — Space Grotesk at display size

---

## Phase 4B — Selected Work & Project Card

**What gets built:**
- `components/ui/ProjectCard.tsx` — linked card: geometric color-block thumbnail, project title, company · duration, one-line description, tag row; hover state via `motion.div whileHover` (thumbnail scale, overlay reveal, arrow translate)
- `components/sections/SelectedWork.tsx` — section heading, 2-column grid of `ProjectCard`, "View all work →" link; passes `projects` from `lib/data.ts`
- Wired into `app/page.tsx` below Hero

**Depends on:** Phase 2 (project data), Phase 3 (Tag, FadeIn), Phase 4A (page structure established)

**Verify:**
- Both project cards render with correct data
- Hover states are smooth and satisfying
- Cards link correctly to `/work/[slug]` (pages don't exist yet — 404 is expected)
- Grid collapses to 1 column on mobile

---

## Phase 4C — About Strip & Contact CTA

**What gets built:**
- `components/sections/AboutStrip.tsx` — short bio teaser (2 sentences from `content.md`), "Read more →" link to `/about`; used only on homepage
- `components/sections/ContactCTA.tsx` — large email as a CTA anchor (`mailto:`), social icon links row (Behance, LinkedIn, Medium), optional `<Badge>` for availability status
- Wired into `app/page.tsx` completing the homepage

**shadcn used:** `Badge`

**Depends on:** Phase 2 (social data), Phase 3 (layout shell)

**Verify:**
- Homepage renders all four sections: Hero → SelectedWork → AboutStrip → ContactCTA
- Email CTA is large and visually prominent
- `mailto:` link opens mail client (will be empty until Vivekita provides email)
- Social links open correct URLs

---

## Phase 5 — Work & Case Study Pages

**What gets built:**
- `app/work/page.tsx` — full-width grid of all `ProjectCard` components; section heading; reads all `projects` from data
- `app/work/[slug]/page.tsx` — dynamic route with `generateStaticParams`; finds project by slug; renders:
  - `components/sections/CaseStudyHero.tsx` — title, company · duration · role meta row, tags, thumbnail
  - `components/sections/CaseStudyBody.tsx` — structured sections: overview, problem, goals, process steps (loops over `process[]`), final images grid, outcome, reflection, next project CTA
- `notFound()` called if slug not found
- `public/images/projects/` placeholder images referenced correctly

**shadcn used:** `Separator` (between case study sections)

**Depends on:** Phase 2 (project data), Phase 3 (Tag, FadeIn), Phase 4B (ProjectCard for work index)

**Verify:**
- `/work` lists both projects
- `/work/revrag-ai` and `/work/getogether` both render without errors
- `/work/invalid-slug` returns 404
- `generateStaticParams` verified via `npm run build` — both slugs pre-rendered
- `// TODO` fields render as empty/hidden gracefully, no crashes

---

## Phase 6 — About Page

**What gets built:**
- `app/about/page.tsx` — page with:
  - `components/sections/ExperienceTimeline.tsx` — vertical list with left border line, one row per role; reads `experience[]`
  - `components/sections/SkillsGrid.tsx` — wrapping flex row of `<Tag>` components; reads `skills[]`
  - Bio paragraph (from `content.md` — "Learning and growing every day" + expanded version when provided)
  - `ContactCTA` at the bottom

**Depends on:** Phase 2 (experience + skills data), Phase 3 (Tag, FadeIn), Phase 4C (ContactCTA)

**Verify:**
- All 4 experience entries render in correct order (most recent first)
- All 7 skills render as tags
- ContactCTA at bottom of page
- `/about` route accessible from Navbar

---

## Phase 7 — Illustration Page

**What gets built:**
- `app/illustration/page.tsx` — page shell with heading and placeholder state
- `components/sections/IllustrationGallery.tsx` — CSS columns masonry grid; each image wrapped in `motion.div`; click opens shadcn `Dialog` lightbox with full-size view and prev/next navigation

**Note:** This phase builds the complete component but the gallery will render a "Coming soon" or empty state until illustration assets are provided by Vivekita.

**shadcn used:** `Dialog`

**Depends on:** Phase 3 (FadeIn, layout shell)

**Verify:**
- `/illustration` route renders without errors
- Empty state displays gracefully (no broken images)
- If test images are added to `public/images/illustrations/`, masonry grid and lightbox work correctly

---

## Phase 8 — Animations

**What gets built:**
- Wrap all section components with `<FadeIn>` — staggered delays per the animation plan in `ARCHITECTURE.md`
- Add stagger to `SelectedWork` project cards (`delay={index * 0.1}`)
- Add stagger to `ExperienceTimeline` items and `SkillsGrid` tags
- `PageTransition` verified working across all routes
- `MagneticButton` confirmed on Hero CTA and ContactCTA
- Nav link hover underline animation (CSS `after:` pseudo-element, `transition: width`)
- Social icon hover scale (`hover:scale-115 transition-transform`)
- `useReducedMotion()` check confirmed in `FadeIn` and `MagneticButton`
- `pointer: coarse` check in `MagneticButton` to disable on touch devices

**Depends on:** All content phases (4A–7) complete — animate what exists

**Verify:**
- Scroll down each page — elements enter smoothly, staggered
- Hover each project card — thumbnail scales, overlay appears
- Hover primary CTAs — magnetic drift visible on desktop
- Route change — fade out/in transition plays
- Open DevTools → Rendering → "Emulate CSS media feature prefers-reduced-motion" → all animations disabled instantly

---

## Phase 9 — Responsive Polish

**What gets built:** No new components — fixes and refinements across all existing code.

**Checklist per breakpoint:**

**Mobile (375px):**
- [ ] Navbar: hamburger opens Sheet, all links accessible
- [ ] Hero: single column, name doesn't overflow, CTAs stack vertically
- [ ] ProjectCard: full-width, touch tap target ≥ 44px
- [ ] CaseStudyBody: images full-width, text readable (≥ 16px)
- [ ] ContactCTA: email wraps cleanly, social links stack
- [ ] Footer: stacked layout

**Tablet (768px):**
- [ ] Hero: two-column layout kicks in
- [ ] Work grid: 2 columns
- [ ] ExperienceTimeline: left border line visible
- [ ] ContactCTA: email on one line

**Desktop (1280px):**
- [ ] All sections at max-width, centered
- [ ] Hero name at full display size
- [ ] Illustration gallery at 4 columns

**Depends on:** All phases complete

**Verify:**
- Chrome DevTools device emulation at 375px, 768px, 1024px, 1280px, 1440px
- No horizontal scroll at any viewport
- No text overflow or clipped elements

---

## Phase 10 — Final Polish

**What gets built:**
- `app/layout.tsx` — complete metadata: `title`, `description`, `openGraph` (title, description, image, url), `twitter` card
- `public/og-image.png` — 1200×630 OG image (simple design: name + title + accent color — built with a script or designed manually)
- `public/favicon.ico` + `app/icon.png` — favicon (simple geometric mark in accent color)
- Each page gets its own `export const metadata` for accurate per-page titles: e.g. `"Work — Vivekita Banyal"`, `"Getogether — Vivekita Banyal"`
- README.md updated with project description, setup instructions, and dev command
- Final `npm run build` — zero errors, zero warnings

**Depends on:** All phases complete

**Verify:**
- Share a URL in Slack/iMessage — OG card previews correctly (title, description, image)
- Browser tab shows correct favicon and page title
- `npm run build` output shows all routes pre-rendered as static
- Lighthouse score: Performance ≥ 90, Accessibility ≥ 90, Best Practices ≥ 90

---

## Phase Order Summary

```
Phase 1  → Foundation (tokens, fonts, layout shell)
Phase 2  → Content data (types, data.ts, real content)
Phase 3  → Shared components (Navbar, Footer, motion wrappers, Tag)
Phase 4A → Hero section
Phase 4B → Selected Work + ProjectCard
Phase 4C → AboutStrip + ContactCTA  [4A, 4B, 4C can run in any order after Phase 3]
Phase 5  → Work index + Case study pages
Phase 6  → About page
Phase 7  → Illustration page
Phase 8  → Animations (after all content pages exist)
Phase 9  → Responsive polish
Phase 10 → Final polish (metadata, favicon, OG image)
```

---

## Content Blockers

These fields in `lib/data.ts` are `// TODO` and must be filled before the site is shippable:

| Field | Needed for |
|---|---|
| `social.email` | Navbar CTA, ContactCTA, Footer |
| `social.linkedin` | Footer, ContactCTA |
| Hero tagline | Phase 4A |
| Full bio paragraph | Phase 4C (AboutStrip), Phase 6 (About page) |
| RevRag AI case study content | Phase 5 |
| Getogether case study content | Phase 5 |
| Illustration assets | Phase 7 |
| Accent color confirmation | Phase 1 (can be updated later) |
