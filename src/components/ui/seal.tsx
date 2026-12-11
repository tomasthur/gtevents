import { cx } from "@/lib/cx";

const SIZE = 100;
const CENTER = SIZE / 2;
const SCALLOPS = 22;

function scallopPath(radius: number, depth: number) {
  const steps = SCALLOPS * 12;
  const points: string[] = [];

  for (let step = 0; step <= steps; step += 1) {
    const angle = (step / steps) * Math.PI * 2;
    const r = radius - depth * (1 - Math.abs(Math.cos((angle * SCALLOPS) / 2)));
    points.push(
      `${(CENTER + r * Math.cos(angle)).toFixed(2)},${(CENTER + r * Math.sin(angle)).toFixed(2)}`,
    );
  }

  return `M${points.join("L")}Z`;
}

const outline = scallopPath(48, 3.2);

type SealProps = {
  children: string;
  className?: string;
};

/** Scalloped seal with a small serif caption, e.g. "No. 01". */
export function Seal({ children, className }: SealProps) {
  return (
    <span
      className={cx("relative inline-flex size-[4.5rem] items-center justify-center", className)}
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="absolute inset-0 size-full fill-surface-elevated stroke-border-strong"
      >
        <path d={outline} strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <circle cx={CENTER} cy={CENTER} r="36" fill="none" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="relative font-serif text-[0.78rem] text-soft">{children}</span>
    </span>
  );
}
