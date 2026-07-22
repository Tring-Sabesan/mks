import type { ReactNode } from "react";

interface NotFoundPageProps {
  className?: string;
  children?: ReactNode;
}

/** Fallback page rendered for unmatched routes. */
export function NotFoundPage({ className, children }: NotFoundPageProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
