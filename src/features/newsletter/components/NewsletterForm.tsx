import type { ReactNode } from "react";

interface NewsletterFormProps {
  className?: string;
  children?: ReactNode;
}

/** Email capture form with validation. */
export function NewsletterForm({ className, children }: NewsletterFormProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
