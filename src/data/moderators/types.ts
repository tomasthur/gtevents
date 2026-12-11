/**
 * Presenter / moderator directory model.
 * Add real profiles in entries.ts — page components read through queries only.
 *
 * Do not invent biographies, languages, qualifications, prices, or availability.
 */

export const moderatorSpecializationIds = [
  "firemne",
  "konferencie",
  "galavecer",
  "kulturne",
  "samospravy",
  "sport",
  "stream",
  "ine",
] as const;

export type ModeratorSpecializationId = (typeof moderatorSpecializationIds)[number];

/** ISO 639-1 codes used on profiles. Extend the list when a real need appears. */
export const moderatorLanguageCodes = ["sk", "cs", "en", "de", "hu", "pl"] as const;

export type ModeratorLanguageCode = (typeof moderatorLanguageCodes)[number];

export type ModeratorImage = {
  src: string;
  alt: string;
  /** Editorial weight in galleries. */
  size?: "standard" | "wide" | "tall" | "feature";
};

export type ModeratorVideoLink = {
  /** Public watch URL (YouTube, Vimeo, or similar). */
  url: string;
  label: string;
};

/**
 * Public visibility of a profile.
 * - `hidden` — never served (draft / withdrawn).
 * - `unlisted` — profile URL works when the directory is enabled; omitted from the index.
 * - `public` — listed in `/moderatori` and reachable by slug.
 */
export type ModeratorVisibility = "hidden" | "unlisted" | "public";

export type ModeratorProfile = {
  slug: string;
  fullName: string;
  /** Short role line, e.g. "Moderátor a prezentér". */
  role: string;
  /** One-line summary for cards; keep factual. */
  summary: string;
  /** Longer biography for the profile page. */
  biography: string;
  languages: readonly ModeratorLanguageCode[];
  specializations: readonly ModeratorSpecializationId[];
  portrait: ModeratorImage | null;
  gallery: readonly ModeratorImage[];
  videoLinks: readonly ModeratorVideoLink[];
  visibility: ModeratorVisibility;
  /**
   * Optional note shown only when a real statement exists.
   * Never invent availability windows or pricing here.
   */
  availabilityNote: string | null;
};
