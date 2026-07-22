import type { ReactNode } from "react";

interface LogoProps {
  className?: string;
  children?: ReactNode;
}

/** Brand logo mark used in header and footer. */
export function Logo({ className, children }: LogoProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
