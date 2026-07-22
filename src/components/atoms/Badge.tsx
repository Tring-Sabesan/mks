import type { ReactNode } from "react";

interface BadgeProps {
  className?: string;
  children?: ReactNode;
}

/** Small label badge for tags and highlights. */
export function Badge({ className, children }: BadgeProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
