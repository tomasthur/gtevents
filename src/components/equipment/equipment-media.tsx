"use client";

import { useState } from "react";
import Image from "next/image";

import { MediaFrame } from "@/components/ui/media-frame";
import { equipmentMissingImageLabel } from "@/config/equipment-ui";
import { cx } from "@/lib/cx";

type EquipmentMediaProps = {
  src: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  mediaClassName?: string;
};

export function EquipmentMedia({
  src,
  alt,
  sizes,
  priority = false,
  className,
  mediaClassName,
}: EquipmentMediaProps) {
  const [failed, setFailed] = useState(!src);

  return (
    <figure className={cx("group", className)}>
      <MediaFrame className={mediaClassName}>
        {failed || !src ? (
          <div
            role="img"
            aria-label={alt || equipmentMissingImageLabel}
            className="absolute inset-0 flex items-end bg-surface p-5"
          >
            <p className="max-w-xs text-sm text-muted">{equipmentMissingImageLabel}</p>
          </div>
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            onError={() => setFailed(true)}
            className="object-cover motion-safe:transition-transform motion-safe:duration-[900ms] motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
          />
        )}
      </MediaFrame>
    </figure>
  );
}
