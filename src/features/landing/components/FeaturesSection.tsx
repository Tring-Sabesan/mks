import type { ReactNode } from "react";

interface FeaturesSectionProps {
  className?: string;
  children?: ReactNode;
}

/** Grid of product feature cards. */
export function FeaturesSection({ className, children }: FeaturesSectionProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
