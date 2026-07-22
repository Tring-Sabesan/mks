import type { ReactNode } from "react";

interface ButtonProps {
  className?: string;
  children?: ReactNode;
}

/** Reusable button primitive with variants. */
export function Button({ className, children }: ButtonProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
