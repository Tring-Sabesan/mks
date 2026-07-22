import type { ReactNode } from "react";

interface PricingSectionProps {
  className?: string;
  children?: ReactNode;
}

/** Pricing plans comparison section. */
export function PricingSection({ className, children }: PricingSectionProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
