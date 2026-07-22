import type { ReactNode } from "react";

interface LandingTemplateProps {
  className?: string;
  children?: ReactNode;
}

/** Page template arranging landing section slots. */
export function LandingTemplate({ className, children }: LandingTemplateProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
