import Link from "next/link";

import { ReferenceMedia } from "@/components/references/reference-media";
import { referencePlaceholderBadge, referencesHref } from "@/config/references-ui";
import { getCategoryLabel } from "@/data/references";
import type { EventReference } from "@/data/references";
import { cx } from "@/lib/cx";

type ReferenceCardProps = {
  reference: EventReference;
  priority?: boolean;
  className?: string;
  /** Use h3 under a section h2 (e.g. homepage preview). */
  headingLevel?: "h2" | "h3";
};

function mediaAspect(size: EventReference["coverImage"]["size"]) {
  switch (size) {
    case "tall":
      return "aspect-[3/4]";
    case "wide":
      return "aspect-[16/10]";
    case "feature":
      return "aspect-[4/3] lg:aspect-auto lg:min-h-[28rem] lg:h-full";
    default:
      return "aspect-[4/3]";
  }
}

function gridSpan(size: EventReference["coverImage"]["size"]) {
  switch (size) {
    case "feature":
      return "md:col-span-2 lg:col-span-7 lg:row-span-2";
    case "wide":
      return "md:col-span-2 lg:col-span-5";
    case "tall":
      return "lg:col-span-5";
    default:
      return "lg:col-span-5";
  }
}

export function ReferenceCard({
  reference,
  priority = false,
  className,
  headingLevel = "h2",
}: ReferenceCardProps) {
  const href = `${referencesHref}/${reference.slug}`;
  const isPlaceholder = reference.status === "placeholder";
  const Heading = headingLevel;

  return (
    <article className={cx(gridSpan(reference.coverImage.size), className)}>
      <Link href={href} className="group block h-full focus-visible:outline-offset-4">
        <ReferenceMedia
          src={reference.coverImage.src}
          alt={reference.coverImage.alt}
          sizes={
            reference.coverImage.size === "feature"
              ? "(min-width: 1024px) 58vw, 100vw"
              : "(min-width: 1024px) 40vw, 100vw"
          }
          priority={priority}
          mediaClassName={cx("h-full", mediaAspect(reference.coverImage.size))}
          className="h-full"
        />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <p className="text-[0.7rem] font-medium tracking-brand text-silver uppercase">
            {getCategoryLabel(reference.category)}
          </p>
          {isPlaceholder ? (
            <span className="text-[0.7rem] tracking-brand text-gold uppercase">
              {referencePlaceholderBadge}
            </span>
          ) : null}
        </div>
        <Heading className="mt-3 font-display text-3xl tracking-display transition-colors duration-300 group-hover:text-gold motion-reduce:transition-none md:text-4xl">
          {reference.title}
        </Heading>
        <p className="mt-3 max-w-md text-sm text-muted">
          {[reference.location, reference.year].filter(Boolean).join(" · ") ||
            (isPlaceholder ? "Miesto a rok budú doplnené pri skutočnej referencii." : null)}
        </p>
      </Link>
    </article>
  );
}
