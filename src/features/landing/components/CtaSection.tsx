import type { ReactNode } from "react";

interface CtaSectionProps {
  className?: string;
  children?: ReactNode;
}

/** Closing call-to-action band. */
export function CtaSection({ className, children }: CtaSectionProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
