import FadeIn from "@/components/motion/FadeIn";
import Tag from "@/components/ui/Tag";

interface SkillsGridProps {
  skills: string[];
}

export default function SkillsGrid({ skills }: SkillsGridProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, index) => (
        <FadeIn key={skill} delay={index * 0.03}>
          <Tag
            label={skill}
            variant={index % 3 === 0 ? "accent" : "default"}
            className="text-xs py-1.5 px-4"
          />
        </FadeIn>
      ))}
    </div>
  );
}
