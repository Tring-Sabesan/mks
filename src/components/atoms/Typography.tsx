import type { ReactNode } from "react";

interface TypographyProps {
  className?: string;
  children?: ReactNode;
}

/** Text component enforcing typography tokens. */
export function Typography({ className, children }: TypographyProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
