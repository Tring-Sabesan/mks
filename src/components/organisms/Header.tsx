import type { ReactNode } from "react";

interface HeaderProps {
  className?: string;
  children?: ReactNode;
}

/** Site header with logo, navigation, and CTA. */
export function Header({ className, children }: HeaderProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
