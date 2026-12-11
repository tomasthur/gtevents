import type { ReactNode } from "react";

import { cx } from "@/lib/cx";

type SectionShellProps = {
  children: ReactNode;
  className?: string;
  tone?: "default" | "alt";
  id?: string;
  "aria-labelledby"?: string;
};

export function SectionShell({
  children,
  className,
  tone = "default",
  id,
  "aria-labelledby": ariaLabelledBy,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cx("relative", tone === "alt" && "bg-surface", className)}
    >
      {children}
    </section>
  );
}
