import type { Project, Experience, Illustration, SocialLinks } from "./types";

export const projects: Project[] = [
  {
    slug: "revrag-ai",
    title: "RevRag AI",
    company: "Revrag",
    duration: "Oct 2024 – Present",
    description:
      "Designed the end-to-end product experience for an AI-powered sales agent platform — from onboarding to the core agent configuration interface used by contact centre teams.",
    tags: ["Product Design", "AI SaaS", "B2B"],
    thumbnail: "/images/projects/revrag-cover.png",
    accentColor: "#FF4D00",
    caseStudy: {
      role: "Product Designer",
      timeline: "Oct 2024 – Present",
      tools: [], // TODO: add tools when provided
      overview:
        "Revrag.AI builds AI sales agents for contact centres. As the product designer, I own the end-to-end design of the platform — from onboarding flows to the core agent configuration interface.", // TODO: expand with full case study content
      problem: "", // TODO
      goals: [], // TODO
      process: [], // TODO
      finalImages: [], // TODO
      outcome: "", // TODO
    },
  },
  {
    slug: "inkle",
    title: "Inkle",
    company: "Inkle",
    duration: "Jul 2022 – Sep 2024",
    description: "Led product design across Inkle's suite of financial tools — helping global startups manage US banking, bookkeeping, and compliance from a single, intuitive platform.",
    tags: ["Product Design", "FinTech", "SaaS"],
    thumbnail: "/images/projects/inkle-cover.jpg",
    accentColor: "#0EA5E9",
    caseStudy: {
      role: "Product Designer",
      timeline: "Jul 2022 – Sep 2024",
      tools: [],
      overview: "Designed end-to-end product experiences for Inkle's suite of financial tools — helping global startups manage US banking, bookkeeping, and compliance from one place.",
      problem: "", // TODO
      goals: [], // TODO
      process: [], // TODO
      finalImages: [], // TODO
      outcome: "", // TODO
    },
  },
  {
    slug: "getogether",
    title: "Getogether",
    company: "Hackathon",
    duration: "2024",
    description: "A mobile app designed at a hackathon to bring event planning into one place — letting hosts create events, manage vendors, and keep guests in the loop with minimal friction.",
    tags: ["Product Design", "Mobile", "Hackathon"],
    thumbnail: "/images/projects/getogether-cover.jpg",
    accentColor: "#7C3AED",
    caseStudy: {
      role: "Product Designer",
      timeline: "2024",
      tools: [], // TODO: add tools when provided
      overview:
        "A user-friendly app that enables users to create events, manage vendors and guests, allow guests to RSVP, and facilitate seamless communication between hosts and guests.",
      problem:
        "Event planning is fragmented across multiple tools — messages, spreadsheets, and calendar apps. Hosts have no single place to coordinate vendors, guests, and communication.", // TODO: expand
      goals: [
        "Let hosts create and manage events in one place",
        "Enable guest RSVP with minimal friction",
        "Streamline host-to-guest and host-to-vendor communication",
        "Support adding vendors and their services to an event",
      ],
      process: [], // TODO: add process steps when case study content is provided
      finalImages: [], // TODO
      outcome: "", // TODO
    },
  },
];

export const experience: Experience[] = [
  {
    company: "Revrag",
    role: "Product Designer",
    start: "Oct 2024",
    end: "Present",
    description: "AI Sales Agents for Contact Centres",
  },
  {
    company: "Inkle",
    role: "Product Designer",
    start: "Jul 2022",
    end: "Sep 2024",
  },
  {
    company: "Fanstan",
    role: "Designer",
    start: "Jan 2022",
    end: "Jun 2022",
  },
  {
    company: "Allround",
    role: "Designer",
    start: "Jun 2021",
    end: "Dec 2021",
  },
];

export const skills: string[] = [
  "Product Design",
  "UI/UX Design",
  "Visual Design",
  "Illustration",
  "Graphic Design",
  "Web Design",
  "Brand Identity",
];

export const illustrations: Illustration[] = [];

export const social: SocialLinks = {
  email: "vivekitabanyal@gmail.com",
  linkedin: "https://www.linkedin.com/in/vivekita-banyal-854551212/",
  behance: "https://www.behance.net/videsigns14",
  medium: "https://medium.com/@vivekitabanyal",
};

export const bio = {
  short:
    "Product Designer based in Bengaluru. Learning and growing every day.",
  full: "I'm Vivekita Banyal, a Product Designer based in Bengaluru with a focus on product design, illustration, and visual storytelling. I believe good design is the result of curiosity, iteration, and genuine empathy for the people using what you build.", // TODO: replace with Vivekita's own words
};
