import Image from "next/image";
import Link from "next/link";

import { brandMark, officialLogo } from "@/config/brand";
import { site } from "@/config/site";
import { cx } from "@/lib/cx";

type LogoProps = {
  linked?: boolean;
  /** `mark` is the bare GT letters; `full` is the official logo with signature. */
  variant?: "mark" | "full";
  className?: string;
  priority?: boolean;
};

export function Logo({ linked = false, variant = "mark", className, priority = false }: LogoProps) {
  const content =
    variant === "mark" ? (
      <Image
        src={brandMark.src}
        alt=""
        width={brandMark.width}
        height={brandMark.height}
        priority={priority}
        sizes="96px"
        className={cx("h-8 w-auto md:h-10", className)}
      />
    ) : (
      <Image
        src={officialLogo.src}
        alt={linked ? "" : officialLogo.alt}
        width={officialLogo.width}
        height={officialLogo.height}
        sizes="176px"
        className={cx("size-36 md:size-44", className)}
      />
    );

  if (!linked) {
    return variant === "mark" ? (
      <span>
        {content}
        <span className="sr-only">{site.name}</span>
      </span>
    ) : (
      content
    );
  }

  return (
    <Link
      href="/"
      aria-label={`${site.name} — Domov`}
      className="block w-fit transition-opacity duration-300 hover:opacity-80"
    >
      {content}
    </Link>
  );
}
