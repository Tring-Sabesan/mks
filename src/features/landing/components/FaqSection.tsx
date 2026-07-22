import type { ReactNode } from "react";

interface FaqSectionProps {
  className?: string;
  children?: ReactNode;
}

/** Accordion list of frequently asked questions. */
export function FaqSection({ className, children }: FaqSectionProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
