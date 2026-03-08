import { cn } from "@/lib/utils";

interface TagProps {
  label: string;
  variant?: "default" | "accent";
  className?: string;
}

export default function Tag({ label, variant = "default", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-widest",
        variant === "default" &&
          "bg-[#FFF0EB] text-[#FF4D00]",
        variant === "accent" &&
          "bg-[#EDE9FE] text-[#7C3AED]",
        className
      )}
    >
      {label}
    </span>
  );
}
