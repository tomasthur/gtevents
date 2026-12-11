import { cx } from "@/lib/cx";

type SideLabelsProps = {
  labels: readonly string[];
  className?: string;
};

/** Vertical captions in the left margin, read bottom-to-top. */
export function SideLabels({ labels, className }: SideLabelsProps) {
  return (
    <div aria-hidden="true" className={cx("flex flex-col gap-24", className)}>
      {labels.map((label) => (
        <p
          key={label}
          className="rotate-180 font-display text-[0.62rem] tracking-[0.32em] whitespace-nowrap text-muted uppercase [writing-mode:vertical-rl]"
        >
          {label}
        </p>
      ))}
    </div>
  );
}
