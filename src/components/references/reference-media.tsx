"use client";

import { useState } from "react";
import Image from "next/image";

import { MediaFrame } from "@/components/ui/media-frame";
import { referenceMissingImageLabel } from "@/config/references-ui";
import { cx } from "@/lib/cx";

type ReferenceMediaProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  mediaClassName?: string;
  caption?: string;
};

export function ReferenceMedia({
  src,
  alt,
  sizes,
  priority = false,
  className,
  mediaClassName,
  caption,
}: ReferenceMediaProps) {
  const [failed, setFailed] = useState(!src);

  return (
    <figure className={cx("group", className)}>
      <MediaFrame className={mediaClassName}>
        {failed ? (
          <div
            role="img"
            aria-label={alt || referenceMissingImageLabel}
            className="absolute inset-0 flex items-end bg-surface p-6"
          >
            <p className="max-w-xs text-sm text-muted">{referenceMissingImageLabel}</p>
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
      {caption ? (
        <figcaption className="mt-4 max-w-md text-[0.8rem] leading-relaxed tracking-wide text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
