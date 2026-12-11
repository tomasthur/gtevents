/**
 * Event portfolio model.
 * Add new live events in entries.ts — page components read through queries only.
 */

export const referenceCategoryIds = [
  "firemne",
  "konferencie",
  "koncerty",
  "kulturne",
  "samospravy",
  "sukromne",
] as const;

export type ReferenceCategoryId = (typeof referenceCategoryIds)[number];

export type ReferenceImage = {
  src: string;
  alt: string;
  /** Editorial weight in overview and detail galleries. */
  size?: "standard" | "wide" | "tall" | "feature";
};

export type ReferenceTestimonial = {
  quote: string;
  author: string;
  role?: string;
};

export type EventReference = {
  slug: string;
  title: string;
  category: ReferenceCategoryId;
  /** Null until a real venue is supplied. */
  location: string | null;
  /** Null until a real year is supplied. */
  year: number | null;
  description: string;
  services: readonly string[];
  coverImage: ReferenceImage;
  gallery: readonly ReferenceImage[];
  testimonial?: ReferenceTestimonial;
  /**
   * `placeholder` — labeled layout sample, not a GT Events job.
   * `published` — confirmed reference ready for the public portfolio.
   */
  status: "placeholder" | "published";
};
