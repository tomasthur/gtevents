import Image from "next/image";

import { MediaFrame } from "@/components/ui/media-frame";
import { illustrationCaption } from "@/config/home";
import { cx } from "@/lib/cx";

type IllustrationFrameProps = {
  src: string;
  alt: string;
  sizes: string;
  mediaClassName?: string;
  frameClassName?: string;
  priority?: boolean;
  showCaption?: boolean;
  /** Disable cinematic overlay (e.g. full-bleed hero that owns its own gradient). */
  plain?: boolean;
};

export function IllustrationFrame({
  src,
  alt,
  sizes,
  mediaClassName,
  frameClassName,
  priority = false,
  showCaption = true,
  plain = false,
}: IllustrationFrameProps) {
  return (
    <figure className={cx("group", frameClassName)}>
      <MediaFrame className={mediaClassName} overlay={!plain}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover motion-safe:transition-transform motion-safe:duration-[900ms] motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
        />
      </MediaFrame>
      {showCaption ? (
        <figcaption className="mt-4 max-w-md text-[0.8rem] leading-relaxed tracking-wide text-muted">
          {illustrationCaption}
        </figcaption>
      ) : null}
    </figure>
  );
}
