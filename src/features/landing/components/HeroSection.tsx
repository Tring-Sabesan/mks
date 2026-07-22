import type { ReactNode } from "react";

interface HeroSectionProps {
  className?: string;
  children?: ReactNode;
}

/** Hero banner with headline, subtext, and primary CTA. */
export function HeroSection({ className, children }: HeroSectionProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
