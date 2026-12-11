import Image from "next/image";

import type { ModeratorImage } from "@/data/moderators/types";
import { cx } from "@/lib/cx";

type ModeratorGalleryProps = {
  images: readonly ModeratorImage[];
  className?: string;
};

export function ModeratorGallery({ images, className }: ModeratorGalleryProps) {
  if (images.length === 0) {
    return null;
  }

  return (
    <ul className={cx("grid gap-4 sm:grid-cols-2", className)}>
      {images.map((image) => (
        <li
          key={`${image.src}-${image.alt}`}
          className={cx(
            "relative overflow-hidden bg-surface",
            image.size === "wide" && "sm:col-span-2",
            image.size === "feature" && "sm:col-span-2 aspect-[16/9]",
            image.size !== "feature" && "aspect-[4/3]",
          )}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </li>
      ))}
    </ul>
  );
}
