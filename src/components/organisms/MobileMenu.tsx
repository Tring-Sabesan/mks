import type { ReactNode } from "react";

interface MobileMenuProps {
  className?: string;
  children?: ReactNode;
}

/** Slide-out navigation menu for small screens. */
export function MobileMenu({ className, children }: MobileMenuProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
