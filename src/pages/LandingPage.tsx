import type { ReactNode } from "react";

interface LandingPageProps {
  className?: string;
  children?: ReactNode;
}

/** Landing page composing all marketing sections. */
export function LandingPage({ className, children }: LandingPageProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
