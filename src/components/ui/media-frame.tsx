import type { ReactNode } from "react";

import { cx } from "@/lib/cx";

type MediaFrameProps = {
  children: ReactNode;
  className?: string;
  /** Soft cinematic gradient over the media. */
  overlay?: boolean;
};

/**
 * Positioned parent for next/image `fill`.
 * Keep `relative overflow-hidden` as Tailwind utilities — custom CSS classes
 * are unreliable for this in the current Tailwind v4 setup.
 */
export function MediaFrame({ children, className, overlay = true }: MediaFrameProps) {
  return (
    <div className={cx("relative overflow-hidden bg-surface", className)}>
      {children}
      {overlay ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(7_7_7/0.45),transparent_42%),linear-gradient(to_right,rgb(7_7_7/0.18),transparent_30%)]"
        />
      ) : null}
    </div>
  );
}
