import { cx } from "@/lib/cx";

/** A plain line, or a line that opens with a muted lead-in word ("a" osvetlenie). */
export type TitleLine = string | { readonly muted: string; readonly text?: string };

type DisplayTitleProps = {
  lines: readonly TitleLine[];
  as?: "h1" | "h2" | "p";
  id?: string;
  size?: "hero" | "section";
  className?: string;
};

export function DisplayTitle({
  lines,
  as: Tag = "h2",
  id,
  size = "section",
  className,
}: DisplayTitleProps) {
  return (
    <Tag
      id={id}
      className={cx(
        "font-display font-medium tracking-display text-foreground uppercase",
        size === "hero" ? "text-display" : "text-heading",
        className,
      )}
    >
      {lines.map((line, index) => (
        <span key={index} className="block">
          {typeof line === "string" ? (
            line
          ) : (
            <>
              <span className="text-silver">{line.muted}</span>
              {line.text ? ` ${line.text}` : null}
            </>
          )}
        </span>
      ))}
    </Tag>
  );
}
