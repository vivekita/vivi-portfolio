"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Tag from "@/components/ui/Tag";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/work/${project.slug}`} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] focus-visible:ring-offset-2 rounded-2xl">
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="overflow-hidden rounded-2xl border border-border bg-base hover:border-[#FF4D00]/30 transition-colors duration-300"
      >
        {/* Thumbnail */}
        <div className="relative overflow-hidden aspect-[16/9]">
          <div
            className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
            style={{ backgroundColor: project.accentColor + "18" }}
          />
          {/* Geometric thumbnail SVG */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 640 360"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="640" height="360" fill={project.accentColor + "10"} />
            <circle cx="480" cy="80" r="160" fill={project.accentColor} opacity="0.15" />
            <rect
              x="80"
              y="180"
              width="200"
              height="120"
              fill={project.accentColor}
              opacity="0.8"
              rx="4"
            />
            <circle cx="560" cy="280" r="80" stroke={project.accentColor} strokeWidth="2" fill="none" opacity="0.4" />
            <rect x="320" y="40" width="100" height="100" fill={project.accentColor} opacity="0.2" rx="2" />
          </svg>

          {/* Hover/focus overlay */}
          <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/60 group-focus-visible:bg-ink/60 transition-all duration-300 flex items-center justify-center">
            <span className="text-white font-display font-bold text-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 tracking-wider uppercase">
              View Case Study →
            </span>
          </div>
        </div>

        {/* Card body */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-display text-xl font-bold text-ink group-hover:text-[#FF4D00] transition-colors">
              {project.title}
            </h3>
            <span className="text-ink/30 group-hover:text-[#FF4D00] group-hover:translate-x-1 transition-all duration-200 text-lg">
              →
            </span>
          </div>
          <p className="text-sm text-ink/50 mb-3">
            {project.company} · {project.duration}
          </p>
          <p className="text-sm text-ink/70 mb-4 leading-relaxed">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <Tag key={i} label={tag} variant={i % 2 === 0 ? "default" : "accent"} />
            ))}
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
