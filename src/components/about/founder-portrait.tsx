"use client";

import { useState } from "react";
import Image from "next/image";

import { GlyphShape, type GlyphLetter } from "@/components/ui/brand-glyph";
import { aboutPortraitPlaceholder, type FounderPortrait } from "@/config/about";
import { cx } from "@/lib/cx";

type FounderPortraitProps = {
  portrait: FounderPortrait | null;
  name: string;
  initial: GlyphLetter;
  priority?: boolean;
  className?: string;
};

export function FounderPortraitMedia({
  portrait,
  name,
  initial,
  priority = false,
  className,
}: FounderPortraitProps) {
  const [failed, setFailed] = useState(!portrait?.src);

  return (
    <figure className={cx("group", className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        {failed || !portrait ? (
          <div
            role="img"
            aria-label={`${name}. ${aboutPortraitPlaceholder}`}
            className="absolute inset-0 p-7"
          >
            <GlyphShape
              letter={initial}
              className="absolute -bottom-[12%] left-[10%] w-[88%] text-[#25282c]"
            />
            <p className="relative font-serif text-sm text-muted">{aboutPortraitPlaceholder}</p>
          </div>
        ) : (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            priority={priority}
            onError={() => setFailed(true)}
            className="object-cover grayscale-[0.6] transition-[filter,scale] duration-700 group-hover:scale-[1.03] group-hover:grayscale-0 motion-reduce:transition-none"
          />
        )}
      </div>
    </figure>
  );
}
