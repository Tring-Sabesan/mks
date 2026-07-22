import type { ReactNode } from "react";

interface TestimonialsSectionProps {
  className?: string;
  children?: ReactNode;
}

/** Customer testimonials carousel. */
export function TestimonialsSection({ className, children }: TestimonialsSectionProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
