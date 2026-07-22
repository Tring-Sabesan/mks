import type { ReactNode } from "react";

interface RootLayoutProps {
  className?: string;
  children?: ReactNode;
}

/** Top-level layout with header, footer, and page outlet. */
export function RootLayout({ className, children }: RootLayoutProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
