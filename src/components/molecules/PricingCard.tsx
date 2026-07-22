import type { ReactNode } from "react";

interface PricingCardProps {
  className?: string;
  children?: ReactNode;
}

/** Card presenting a pricing plan and CTA. */
export function PricingCard({ className, children }: PricingCardProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
