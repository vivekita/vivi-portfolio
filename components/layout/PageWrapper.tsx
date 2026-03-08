import { cn } from "@/lib/utils";

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageWrapper({ children, className }: PageWrapperProps) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-6 md:px-10 xl:px-16", className)}>
      {children}
    </div>
  );
}
