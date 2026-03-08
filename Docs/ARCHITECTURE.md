# Architecture Document
## Vivekita Banyal — Portfolio Website

**Version:** 1.0
**Date:** March 2026

---

## 1. Tech Stack

| Technology | Version | Why |
|---|---|---|
| **Next.js** | 15 (App Router) | File-based routing, static export, `generateStaticParams` for case study pages, `next/image` and `next/font` built in |
| **TypeScript** | 5.x | Type safety across all components and data — catches mismatches between `lib/data.ts` and component props at build time |
| **Tailwind CSS** | v4 | Utility-first styling with CSS custom properties via `@theme` — no runtime overhead, consistent spacing scale |
| **shadcn/ui** | latest | Accessible, unstyled-by-default base components — we own the visual layer, shadcn handles behavior and accessibility |
| **Framer Motion** | 11.x | Scroll-triggered animations, page transitions, spring physics for magnetic effects — declarative and composable with React |

**What's intentionally excluded:** No backend, no API routes, no server actions, no database, no authentication. The site is 100% static.

---

## 2. Project Structure

```
vivekitabanyal/
│
├── app/
│   ├── layout.tsx                        # Root layout: Navbar, Footer, fonts, global metadata
│   ├── page.tsx                          # Home: Hero + SelectedWork + AboutStrip + ContactCTA
│   ├── about/
│   │   └── page.tsx                      # Bio, ExperienceTimeline, SkillsGrid, ContactCTA
│   ├── work/
│   │   ├── page.tsx                      # All case studies listed in a grid
│   │   └── [slug]/
│   │       └── page.tsx                  # Individual case study (dynamic, statically generated)
│   └── illustration/
│       └── page.tsx                      # Full illustration gallery
│
├── components/
│   │
│   ├── layout/
│   │   ├── Navbar.tsx                    # Top nav, mobile drawer trigger
│   │   ├── Footer.tsx                    # Name, year, social links
│   │   └── PageWrapper.tsx              # Max-width container + page entry animation
│   │
│   ├── sections/
│   │   ├── Hero.tsx                      # Name, title, tagline, CTAs, geometric background
│   │   ├── SelectedWork.tsx              # 2-column project card grid (homepage)
│   │   ├── AboutStrip.tsx               # Bio teaser + link to /about (homepage only)
│   │   ├── ContactCTA.tsx               # Email CTA + social links
│   │   ├── CaseStudyHero.tsx            # Project title, meta, tags
│   │   ├── CaseStudyBody.tsx            # Full structured case study content
│   │   ├── IllustrationGallery.tsx      # Masonry grid + lightbox
│   │   ├── ExperienceTimeline.tsx       # Chronological role list
│   │   └── SkillsGrid.tsx              # Wrapping flex row of Tag components
│   │
│   ├── ui/
│   │   ├── ProjectCard.tsx              # Custom: thumbnail + metadata + hover state
│   │   ├── Tag.tsx                      # Custom: category/skill pill label
│   │   ├── button.tsx                   # shadcn/ui
│   │   ├── badge.tsx                    # shadcn/ui
│   │   ├── separator.tsx                # shadcn/ui
│   │   ├── sheet.tsx                    # shadcn/ui — mobile nav drawer
│   │   └── dialog.tsx                   # shadcn/ui — illustration lightbox
│   │
│   └── motion/
│       ├── FadeIn.tsx                   # Scroll-triggered fade+slide wrapper
│       ├── MagneticButton.tsx           # Cursor-pull effect on primary CTAs
│       └── PageTransition.tsx           # Route-level AnimatePresence wrapper
│
├── lib/
│   ├── data.ts                          # All site content (single source of truth)
│   └── types.ts                         # TypeScript interfaces for all data shapes
│
├── public/
│   ├── images/
│   │   ├── projects/                    # Case study thumbnails and in-body images
│   │   └── illustrations/               # Illustration gallery assets
│   ├── resume.pdf                       # Optional — linked from About page
│   └── og-image.png                     # Open Graph image for social sharing
│
└── styles/
    └── globals.css                      # Tailwind base import, @theme tokens, global resets
```

---

## 3. Pages & Routing

### Route Map

| URL | File | Rendering | Notes |
|---|---|---|---|
| `/` | `app/page.tsx` | Static | Homepage — all primary sections |
| `/about` | `app/about/page.tsx` | Static | Full bio, timeline, skills |
| `/work` | `app/work/page.tsx` | Static | All case studies listed |
| `/work/revrag-ai` | `app/work/[slug]/page.tsx` | Static (pre-rendered) | Slug from `project.slug` in data.ts |
| `/work/getogether` | `app/work/[slug]/page.tsx` | Static (pre-rendered) | Same template, different data |
| `/illustration` | `app/illustration/page.tsx` | Static | Illustration gallery |

### Static Generation for Case Studies

`/work/[slug]` is a dynamic route rendered at build time using `generateStaticParams`. No runtime server needed.

```ts
// app/work/[slug]/page.tsx
import { projects } from '@/lib/data'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) notFound()
  return (
    <>
      <CaseStudyHero project={project} />
      <CaseStudyBody project={project} />
    </>
  )
}
```

### Navigation Structure

```
Navbar links:
  Work        → /work
  Illustration → /illustration
  About       → /about
  Get in touch → mailto: (or /about#contact)

Footer links:
  Behance · LinkedIn · Email
```

---

## 4. Component Breakdown

### Layout Components

---

#### `Navbar.tsx`

**Purpose:** Persistent top navigation. Fixed on scroll. Collapses to hamburger on mobile.

**Props:** None — reads `social.email` from `lib/data.ts` directly.

**Behavior:**
- `usePathname()` to highlight active route
- On mobile: hamburger icon triggers `<Sheet>` (shadcn/ui) drawer with full nav links
- "Get in touch" is a `<Button variant="default">` (shadcn/ui) on desktop, plain link in mobile drawer

**shadcn/ui used:** `Sheet`, `Button`

---

#### `Footer.tsx`

**Purpose:** Minimal global footer. Name, copyright year, social links.

**Props:** None — reads `social` from `lib/data.ts` directly.

**shadcn/ui used:** None

---

#### `PageWrapper.tsx`

**Purpose:** Consistent horizontal padding and max-width container. Wraps `{children}` in `<PageTransition>` for route-level animation.

**Props:**
```ts
{
  children: React.ReactNode
  className?: string
}
```

**shadcn/ui used:** None

---

### Section Components

---

#### `Hero.tsx`

**Purpose:** Full-viewport opening section. Establishes identity immediately.

**Props:** None — reads `social` from `lib/data.ts` directly. Tagline and bio are hardcoded strings (updated when content is ready).

**Layout:**
- Left column (60%): Name (display size), title, location, tagline, two CTAs
- Right column (40%): Abstract geometric SVG composition — CSS shapes, no stock images
- Mobile: single column, geometric background becomes subtle

**CTAs:**
- Primary: `<MagneticButton>` → scrolls to `#work` or `/work`
- Secondary: `<Button variant="ghost">` → `mailto:` link

**shadcn/ui used:** `Button`

---

#### `SelectedWork.tsx`

**Purpose:** Curated 2-column project grid on the homepage.

**Props:**
```ts
{
  projects: Project[]
}
```

**Renders:** One `<ProjectCard>` per project. "View all work →" link to `/work` below the grid.

**shadcn/ui used:** None

---

#### `AboutStrip.tsx`

**Purpose:** Lightweight about teaser on the homepage. 2-sentence bio max, links to `/about`.

**Props:**
```ts
{
  bio: string
}
```

**shadcn/ui used:** None

---

#### `ContactCTA.tsx`

**Purpose:** Email as a headline-sized CTA. Used at the bottom of Home and About pages.

**Props:**
```ts
{
  email: string
  availableForWork?: boolean
}
```

**Renders:**
- `<MagneticButton>` wrapping a large `mailto:` anchor
- Social links row (Behance, LinkedIn)
- Optional `<Badge>` "Open to opportunities" if `availableForWork` is true

**shadcn/ui used:** `Badge`

---

#### `CaseStudyHero.tsx`

**Purpose:** Top section of each case study page — project identity and meta at a glance.

**Props:**
```ts
{
  project: Project
}
```

**Renders:**
- Project title (heading size)
- Company · Duration · Role in a single metadata row
- Tags as `<Tag>` components
- Geometric/color thumbnail or hero image

**shadcn/ui used:** `Separator`

---

#### `CaseStudyBody.tsx`

**Purpose:** Full structured case study content rendered from data.

**Props:**
```ts
{
  project: Project
  nextProject?: Project   // for the "Next project" CTA at the bottom
}
```

**Section order rendered:**
1. Overview (role, timeline, tools used)
2. Problem statement
3. Goals
4. Process steps (loops over `caseStudy.process[]`)
5. Final designs (image grid)
6. Outcome
7. Reflection (if present)
8. Next project CTA

**shadcn/ui used:** `Separator`

---

#### `IllustrationGallery.tsx`

**Purpose:** Full illustration portfolio — masonry grid with lightbox.

**Props:**
```ts
{
  illustrations: Illustration[]
}
```

**Behavior:** Clicking any image opens `<Dialog>` (shadcn/ui) with full-size view. Previous/next navigation inside the dialog.

**shadcn/ui used:** `Dialog`

---

#### `ExperienceTimeline.tsx`

**Purpose:** Chronological list of roles with a vertical left-border line.

**Props:**
```ts
{
  experience: Experience[]
}
```

**Renders per item:** Company (bold), Role title, Date range. Most recent first.

**shadcn/ui used:** None

---

#### `SkillsGrid.tsx`

**Purpose:** Wrapping flex row of skill tags.

**Props:**
```ts
{
  skills: string[]
}
```

**Renders:** One `<Tag>` per skill string.

**shadcn/ui used:** None

---

### UI Components

---

#### `ProjectCard.tsx` (Custom)

**Purpose:** Linked card for a single project. Used in `SelectedWork` and `/work` page.

**Props:**
```ts
{
  project: Project
}
```

**Structure:**
```
┌─────────────────────────────────────┐
│  [Geometric / color-block thumbnail]│
│                                     │
├─────────────────────────────────────┤
│  Project Title               [→]    │
│  Company · Duration                 │
│  Short description                  │
│  [tag]  [tag]  [tag]                │
└─────────────────────────────────────┘
```

**Hover state (Framer Motion `whileHover`):**
- Thumbnail scales to 1.04
- Overlay appears with "View Case Study" text
- Arrow icon translates right

**The entire card is a Next.js `<Link href={/work/${project.slug}}`>.**

**shadcn/ui used:** None

---

#### `Tag.tsx` (Custom)

**Purpose:** Category/skill label pill.

**Props:**
```ts
{
  label: string
  variant?: 'default' | 'accent'
}
```

**Appearance:** Uppercase, wide letter-spacing, small font size, accent background tint, accent text color.

**shadcn/ui used:** None

---

### Motion Components

---

#### `FadeIn.tsx`

**Purpose:** Reusable scroll-triggered entrance animation. Wraps any content.

**Props:**
```ts
{
  children: React.ReactNode
  delay?: number       // default: 0
  direction?: 'up' | 'down' | 'left' | 'right'  // default: 'up'
  duration?: number    // default: 0.5
  className?: string
}
```

**Implementation:** `motion.div` + `useInView` (triggerOnce: true). Animates from `{ opacity: 0, y: 20 }` to `{ opacity: 1, y: 0 }`. Respects `useReducedMotion()` — if true, skips animation entirely.

**Usage:**
```tsx
<FadeIn delay={0.2}>
  <ProjectCard project={project} />
</FadeIn>
```

---

#### `MagneticButton.tsx`

**Purpose:** Cursor-pull effect on primary CTAs. Element drifts toward mouse on proximity.

**Props:**
```ts
{
  children: React.ReactNode
  className?: string
  strength?: number    // default: 0.3 — how far it follows the cursor
}
```

**Implementation:** Tracks `mousemove` on a bounding ref. Computes offset from center. Applies `x` and `y` via Framer Motion `useSpring` with stiffness/damping for physical feel. Resets on `mouseleave`. Disabled when `useReducedMotion()` is true.

---

#### `PageTransition.tsx`

**Purpose:** Smooth fade between routes.

**Props:**
```ts
{
  children: React.ReactNode
}
```

**Implementation:** `<AnimatePresence mode="wait">` wrapping a `motion.div` keyed to the current pathname (`usePathname()`). Outgoing page fades out (opacity 1 → 0, duration 0.2s). Incoming page fades in (opacity 0 → 1, duration 0.3s). Used once inside `PageWrapper.tsx`.

---

## 5. Content Strategy

### Single source of truth: `lib/data.ts`

All text, metadata, and asset paths live in one file. Components never hardcode content strings.

### TypeScript interfaces (`lib/types.ts`)

```ts
export interface Project {
  slug: string
  title: string
  company: string
  duration: string
  description: string          // one-line, shown on cards
  tags: string[]
  thumbnail: string            // path relative to /public/images/projects/
  caseStudy: {
    role: string
    timeline: string
    tools: string[]
    overview: string
    problem: string
    goals: string[]
    process: ProcessStep[]
    finalImages: string[]      // paths relative to /public/images/projects/
    outcome: string
    reflection?: string
  }
}

export interface ProcessStep {
  heading: string
  body: string
  images?: string[]
}

export interface Experience {
  company: string
  role: string
  start: string                // e.g. "Jul 2022"
  end: string                  // e.g. "Sep 2024" or "Present"
  description?: string
}

export interface Illustration {
  src: string                  // path relative to /public/images/illustrations/
  alt: string
  width: number
  height: number
}

export interface SocialLinks {
  email: string
  linkedin: string
  behance: string
  medium?: string
}
```

### Data file shape (`lib/data.ts`)

```ts
import type { Project, Experience, Illustration, SocialLinks } from './types'

export const projects: Project[] = [
  {
    slug: 'revrag-ai',
    title: 'RevRag AI',
    company: 'Revrag',
    duration: 'Oct 2024 – Present',
    description: 'Product design for an AI sales agent platform for contact centres.',
    tags: ['Product Design', 'AI SaaS', 'B2B'],
    thumbnail: '/images/projects/revrag-thumbnail.png',
    caseStudy: {
      role: 'Product Designer',
      timeline: 'Oct 2024 – Present',
      tools: [], // TODO
      overview: '', // TODO
      problem: '', // TODO
      goals: [], // TODO
      process: [], // TODO
      finalImages: [], // TODO
      outcome: '', // TODO
    },
  },
  {
    slug: 'getogether',
    title: 'Getogether',
    company: 'Hackathon',
    duration: '2024',
    description: 'Plan and share your events with ease.',
    tags: ['Product Design', 'Mobile', 'Hackathon'],
    thumbnail: '/images/projects/getogether-thumbnail.png',
    caseStudy: {
      role: 'Product Designer',
      timeline: '2024',
      tools: [], // TODO
      overview: 'An app for creating events, managing vendors and guests, RSVP, and host-guest communication.',
      problem: '', // TODO
      goals: [], // TODO
      process: [], // TODO
      finalImages: [], // TODO
      outcome: '', // TODO
    },
  },
]

export const experience: Experience[] = [
  { company: 'Revrag', role: 'Product Designer', start: 'Oct 2024', end: 'Present' },
  { company: 'Inkle', role: 'Product Designer', start: 'Jul 2022', end: 'Sep 2024' },
  { company: 'Fanstan', role: 'Designer', start: 'Jan 2022', end: 'Jun 2022' },
  { company: 'Allround', role: 'Designer', start: 'Jun 2021', end: 'Dec 2021' },
]

export const skills: string[] = [
  'Product Design',
  'UI/UX Design',
  'Visual Design',
  'Illustration',
  'Graphic Design',
  'Web Design',
  'Brand Identity',
]

export const illustrations: Illustration[] = [
  // TODO — populate when assets are provided
]

export const social: SocialLinks = {
  email: '', // TODO
  linkedin: '', // TODO
  behance: 'https://www.behance.net/videsigns14',
  medium: 'https://medium.com/@vivekitabanyal',
}
```

**Rule:** All `// TODO` fields must be filled before the site is buildable. Components that receive empty strings should render gracefully (hide the element, not crash).

---

## 6. Responsive Strategy

### Breakpoints (Tailwind defaults)

| Name | Min-width | Targets |
|---|---|---|
| `sm` | 640px | Large phones (landscape) |
| `md` | 768px | Tablets |
| `lg` | 1024px | Small laptops |
| `xl` | 1280px | Desktops (primary design target) |

### What changes at each breakpoint

#### Navbar
| Breakpoint | Behavior |
|---|---|
| Mobile (< `md`) | Logo left, hamburger right. Full nav hidden. `<Sheet>` drawer on open. |
| `md`+ | Horizontal nav links visible. "Get in touch" button visible. No hamburger. |

#### Hero
| Breakpoint | Behavior |
|---|---|
| Mobile (< `md`) | Single column. Name stacks above tagline and CTAs. Geometric background is a subtle tint, not dominant. |
| `md` | Two columns appear. Text left (60%), geometry right (40%). |
| `xl` | Name scales up to display size. More vertical breathing room. |

#### SelectedWork / Work page grid
| Breakpoint | Columns |
|---|---|
| Mobile (< `md`) | 1 column |
| `md` | 2 columns |
| `xl` | 2 columns (cards grow wider — not 3, keeps focus on each work) |

#### CaseStudyBody
| Breakpoint | Behavior |
|---|---|
| Mobile | Single column. Images full width. |
| `md` | Process steps can use side-by-side image + text layout. |
| `lg`+ | Max-width constrained to ~800px for readability. Centered. |

#### IllustrationGallery
| Breakpoint | Columns |
|---|---|
| Mobile (< `sm`) | 1 column |
| `sm` | 2 columns |
| `md` | 3 columns |
| `xl` | 4 columns |

#### ExperienceTimeline
| Breakpoint | Behavior |
|---|---|
| Mobile | Stacked. Left border line removed or simplified. |
| `md`+ | Left border line visible. Company and date on same row. |

#### ContactCTA
| Breakpoint | Behavior |
|---|---|
| Mobile | Email address wraps if needed. Social links stack vertically. |
| `md`+ | Email is one line. Social links in a horizontal row. |

#### Footer
| Breakpoint | Behavior |
|---|---|
| Mobile | Stacked: name above, links below. |
| `md`+ | Single horizontal row. |

### Touch considerations
- All tap targets minimum 44×44px
- Hover-only states (magnetic button, card overlay) are disabled on touch devices — detected via `pointer: coarse` media query or `useState` tracking of touch events
- `MagneticButton` effect disabled on mobile — renders as a normal button

---

## 7. Animation Plan

### Guiding rules
- Every animation has a job: orient, delight, or give feedback. Nothing moves for decoration.
- Duration range: 0.2s (micro-interactions) to 0.6s (page-level). Nothing longer.
- Easing: `easeOut` for entrances, `easeIn` for exits, `spring` for physical interactions.
- `useReducedMotion()` is checked globally. When true: all Framer Motion animations are replaced with instant state changes. CSS transitions are set to `0ms`.

---

### Page transitions

| Trigger | What happens | Implementation |
|---|---|---|
| Any route change | Current page fades out (0.2s), new page fades in (0.3s) | `<PageTransition>` with `AnimatePresence mode="wait"` |

---

### Scroll-triggered animations

All powered by `<FadeIn>` wrapping sections and cards.

| Element | Animation | Delay |
|---|---|---|
| Hero text (name) | Fade up, `y: 30 → 0` | 0s |
| Hero tagline | Fade up | 0.1s |
| Hero CTAs | Fade up | 0.2s |
| Hero geometry | Fade in (opacity only) | 0.1s |
| Section headings | Fade up | 0s |
| Project cards | Fade up, staggered | 0s, 0.1s per card |
| Experience items | Fade up, staggered | 0.05s per item |
| Skill tags | Fade in, staggered | 0.03s per tag |
| Illustration images | Fade in, staggered | 0.05s per image |
| CaseStudy sections | Fade up on scroll | 0s each |

---

### Hover interactions

| Element | Hover behavior | Implementation |
|---|---|---|
| Project card | Thumbnail scale `1 → 1.04`, overlay fades in, arrow translates right | `motion.div whileHover` |
| Primary CTAs | Magnetic drift toward cursor | `MagneticButton` component |
| Nav links | Underline grows left → right | CSS `after:` pseudo-element, `transition: width` |
| Tag pills | Slight background darkening | Tailwind `hover:` utility |
| Social icons | Scale `1 → 1.15` | CSS `transition: transform` |
| Illustration images | Scale `1 → 1.03`, subtle shadow | CSS or `motion.div whileHover` |

---

### Click / open interactions

| Element | Interaction | Implementation |
|---|---|---|
| Illustration image | Opens lightbox dialog with scale-in animation | shadcn `Dialog` + Framer `AnimatePresence` |
| Mobile nav (hamburger) | Sheet slides in from right | shadcn `Sheet` (built-in animation) |
| Resume download link | No animation — direct file link | Plain `<a>` tag |

---

### Framer Motion API usage summary

| API | Used in | Purpose |
|---|---|---|
| `motion.div` | FadeIn, ProjectCard, PageTransition | Base animated element |
| `AnimatePresence` | PageTransition, Dialog lightbox | Animate elements on mount/unmount |
| `useInView` | FadeIn | Trigger animation when element enters viewport |
| `useReducedMotion` | FadeIn, MagneticButton | Disable motion for accessibility |
| `useSpring` | MagneticButton | Physical spring for cursor-follow |
| `whileHover` | ProjectCard | Declarative hover state |
| `variants` | FadeIn (optional) | Coordinated stagger via parent `staggerChildren` |
