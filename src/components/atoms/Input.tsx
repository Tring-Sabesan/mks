import type { ReactNode } from "react";

interface InputProps {
  className?: string;
  children?: ReactNode;
}

/** Styled text input control. */
export function Input({ className, children }: InputProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
