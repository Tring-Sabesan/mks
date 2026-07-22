import type { ReactNode } from "react";

interface AboutSectionProps {
  className?: string;
  children?: ReactNode;
}

/** About/value proposition content block. */
export function AboutSection({ className, children }: AboutSectionProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
