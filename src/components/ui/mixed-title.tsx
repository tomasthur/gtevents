import { DisplayTitle } from "@/components/ui/display-title";

/** Compatibility wrapper for headings still described as before / muted / after. */
type MixedTitleProps = {
  before: string;
  script: string;
  after?: string;
  as?: "h1" | "h2" | "p";
  id?: string;
  className?: string;
  size?: "hero" | "section";
};

export function MixedTitle({
  before,
  script,
  after = "",
  as = "h2",
  id,
  className,
  size = "section",
}: MixedTitleProps) {
  const lines = [before, { muted: script }, ...(after ? [after] : [])];

  return <DisplayTitle as={as} id={id} size={size} lines={lines} className={className} />;
}
