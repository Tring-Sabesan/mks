import type { ReactNode } from "react";

interface TestimonialCardProps {
  className?: string;
  children?: ReactNode;
}

/** Card showing quote, author, and avatar. */
export function TestimonialCard({ className, children }: TestimonialCardProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
