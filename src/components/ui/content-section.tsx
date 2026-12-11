import type { ReactNode } from "react";

import { SectionHeading } from "@/components/ui/section-heading";

type ContentSectionProps = {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

export function ContentSection({ id, title, eyebrow, children }: ContentSectionProps) {
  const headingId = `${id}-nadpis`;

  return (
    <section
      aria-labelledby={headingId}
      className="mt-section border-t border-border pt-block"
      id={id}
    >
      <SectionHeading as="h2" eyebrow={eyebrow} id={headingId} title={title} />
      <div className="mt-block">{children}</div>
    </section>
  );
}
