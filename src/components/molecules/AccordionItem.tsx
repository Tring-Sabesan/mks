import type { ReactNode } from "react";

interface AccordionItemProps {
  className?: string;
  children?: ReactNode;
}

/** Expandable FAQ question and answer item. */
export function AccordionItem({ className, children }: AccordionItemProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}
