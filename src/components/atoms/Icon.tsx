import type { ReactNode } from "react";

interface IconProps {
  className?: string;
  children?: ReactNode;
}

/** SVG icon wrapper with size and color props. */
export function Icon({ className, children }: IconProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
