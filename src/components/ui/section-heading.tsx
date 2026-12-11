import type { ReactNode } from "react";

import { cx } from "@/lib/cx";

const headingTags = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
} as const;

type SectionHeadingProps = {
  title: string;
  as?: keyof typeof headingTags;
  id?: string;
  eyebrow?: string;
  lede?: ReactNode;
  className?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  title,
  as = "h2",
  id,
  eyebrow,
  lede,
  className,
  align = "left",
}: SectionHeadingProps) {
  const Tag = headingTags[as];

  return (
    <div className={cx(align === "center" && "text-center", className)}>
      {eyebrow ? (
        <p className="font-display text-[0.66rem] tracking-[0.32em] text-muted uppercase">
          {eyebrow}
        </p>
      ) : null}
      <Tag
        id={id}
        className={cx(
          "font-display font-medium tracking-display text-balance text-foreground uppercase",
          as === "h1" ? "text-display" : "text-heading",
          eyebrow ? "mt-6" : undefined,
          align === "center" ? "mx-auto" : "max-w-5xl",
        )}
      >
        {title}
      </Tag>
      {lede ? (
        <>
          <div
            aria-hidden="true"
            className={cx("rule mt-10 w-11", align === "center" && "mx-auto")}
          />
          <p
            className={cx(
              "mt-9 font-serif text-lead text-pretty text-soft",
              align === "center" ? "mx-auto max-w-2xl" : "max-w-[38rem]",
            )}
          >
            {lede}
          </p>
        </>
      ) : null}
    </div>
  );
}
