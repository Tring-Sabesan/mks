import type { ReactNode } from "react";

interface FeatureCardProps {
  className?: string;
  children?: ReactNode;
}

/** Card combining icon, title, and description. */
export function FeatureCard({ className, children }: FeatureCardProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
