export interface ProcessStep {
  heading: string;
  body: string;
  images?: string[];
}

export interface Project {
  slug: string;
  title: string;
  company: string;
  duration: string;
  description: string;
  tags: string[];
  thumbnail: string;
  accentColor: string;
  caseStudy: {
    role: string;
    timeline: string;
    tools: string[];
    overview: string;
    problem: string;
    goals: string[];
    process: ProcessStep[];
    finalImages: string[];
    outcome: string;
    reflection?: string;
  };
}

export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  description?: string;
}

export interface Illustration {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SocialLinks {
  email: string;
  linkedin: string;
  behance: string;
  medium?: string;
}
