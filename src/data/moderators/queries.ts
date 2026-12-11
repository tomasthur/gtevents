import { moderatorEntries } from "@/data/moderators/entries";
import { moderatorLanguageLabels } from "@/data/moderators/languages";
import { moderatorDirectorySettings } from "@/data/moderators/settings";
import { moderatorSpecializationList } from "@/data/moderators/specializations";
import type {
  ModeratorLanguageCode,
  ModeratorProfile,
  ModeratorSpecializationId,
} from "@/data/moderators/types";

export function isModeratorDirectoryEnabled(): boolean {
  return moderatorDirectorySettings.directoryEnabled;
}

export function isModeratorDirectoryInNavigation(): boolean {
  return (
    moderatorDirectorySettings.directoryEnabled &&
    moderatorDirectorySettings.showInNavigation
  );
}

/** Profiles that may appear in the directory index. */
export function getListedModerators(): readonly ModeratorProfile[] {
  if (!isModeratorDirectoryEnabled()) {
    return [];
  }

  return moderatorEntries.filter((entry) => entry.visibility === "public");
}

/** Profiles reachable by slug when the directory feature is on. */
export function getReachableModerators(): readonly ModeratorProfile[] {
  if (!isModeratorDirectoryEnabled()) {
    return [];
  }

  return moderatorEntries.filter(
    (entry) => entry.visibility === "public" || entry.visibility === "unlisted",
  );
}

export function getModeratorBySlug(slug: string): ModeratorProfile | undefined {
  return getReachableModerators().find((entry) => entry.slug === slug);
}

/**
 * Resolve a presenter for inquiry prefills.
 * Accepts public and unlisted profiles even if the directory UI is still off,
 * so soft-launched profile links keep working once data exists.
 */
export function getModeratorForInquiry(slug: string): ModeratorProfile | undefined {
  const normalized = slug.trim().toLowerCase();
  if (!normalized) {
    return undefined;
  }

  return moderatorEntries.find(
    (entry) =>
      entry.slug === normalized &&
      (entry.visibility === "public" || entry.visibility === "unlisted"),
  );
}

export function getModeratorSlugs(): string[] {
  return getReachableModerators().map((entry) => entry.slug);
}

export function filterModeratorsBySpecialization(
  entries: readonly ModeratorProfile[],
  specialization: ModeratorSpecializationId | null,
): readonly ModeratorProfile[] {
  if (!specialization) {
    return entries;
  }

  return entries.filter((entry) => entry.specializations.includes(specialization));
}

export function getActiveModeratorSpecializations() {
  const used = new Set(
    getListedModerators().flatMap((entry) => [...entry.specializations]),
  );
  return moderatorSpecializationList.filter((item) => used.has(item.id));
}

export function formatModeratorLanguages(
  codes: readonly ModeratorLanguageCode[],
): string[] {
  return codes.map((code) => moderatorLanguageLabels[code]);
}

export function hasListedModerators(): boolean {
  return getListedModerators().length > 0;
}
