import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import CaseStudyHero from "@/components/sections/CaseStudyHero";
import CaseStudyBody from "@/components/sections/CaseStudyBody";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Vivekita Banyal`,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject =
    projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : undefined;

  return (
    <>
      <CaseStudyHero project={project} />
      <CaseStudyBody project={project} nextProject={nextProject} />
    </>
  );
}
