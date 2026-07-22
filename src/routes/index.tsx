import type { ReactNode } from "react";

interface RoutesProps {
  className?: string;
  children?: ReactNode;
}

/** Route definitions mapping paths to page components. */
export function Routes({ className, children }: RoutesProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
