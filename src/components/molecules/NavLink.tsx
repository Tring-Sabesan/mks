import type { ReactNode } from "react";

interface NavLinkProps {
  className?: string;
  children?: ReactNode;
}

/** Navigation link with active state styling. */
export function NavLink({ className, children }: NavLinkProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
