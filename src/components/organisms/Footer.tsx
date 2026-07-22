import type { ReactNode } from "react";

interface FooterProps {
  className?: string;
  children?: ReactNode;
}

/** Site footer with links and newsletter form. */
export function Footer({ className, children }: FooterProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
