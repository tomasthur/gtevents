import Image from "next/image";

import { moderatorMissingPortraitLabel } from "@/config/moderators-ui";
import type { ModeratorImage } from "@/data/moderators/types";
import { cx } from "@/lib/cx";

type ModeratorPortraitProps = {
  portrait: ModeratorImage | null;
  fullName: string;
  priority?: boolean;
  className?: string;
};

function initials(fullName: string) {
  return fullName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ModeratorPortrait({
  portrait,
  fullName,
  priority = false,
  className,
}: ModeratorPortraitProps) {
  if (!portrait) {
    return (
      <div
        role="img"
        aria-label={`${fullName}: ${moderatorMissingPortraitLabel}`}
        className={cx("relative aspect-[4/5] overflow-hidden bg-surface", className)}
      >
        <span
          aria-hidden="true"
          className="absolute -bottom-[0.12em] left-6 font-display text-[clamp(7rem,14vw,11rem)] leading-none font-medium text-[#25282c] transition-colors duration-500 group-hover:text-[#2c3034]"
        >
          {initials(fullName)}
        </span>
        <p className="absolute top-6 left-6 font-serif text-sm text-muted">
          {moderatorMissingPortraitLabel}
        </p>
      </div>
    );
  }

  return (
    <div className={cx("relative aspect-[4/5] overflow-hidden bg-surface", className)}>
      <Image
        src={portrait.src}
        alt={portrait.alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        className="object-cover grayscale-[0.6] transition-[filter,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:grayscale-0 motion-reduce:transition-none"
      />
    </div>
  );
}
