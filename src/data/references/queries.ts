import { referenceCategoryList } from "@/data/references/categories";
import { referenceEntries } from "@/data/references/entries";
import type { EventReference, ReferenceCategoryId } from "@/data/references/types";

/** All entries that may appear in the portfolio UI. */
export function getVisibleReferences(): readonly EventReference[] {
  return referenceEntries.filter(
    (entry) => entry.status === "published" || entry.status === "placeholder",
  );
}

export function getPublishedReferences(): readonly EventReference[] {
  return referenceEntries.filter((entry) => entry.status === "published");
}

export function getReferenceBySlug(slug: string): EventReference | undefined {
  return getVisibleReferences().find((entry) => entry.slug === slug);
}

export function getReferenceSlugs(): string[] {
  return getVisibleReferences().map((entry) => entry.slug);
}

export function filterReferencesByCategory(
  entries: readonly EventReference[],
  category: ReferenceCategoryId | null,
): readonly EventReference[] {
  if (!category) {
    return entries;
  }

  return entries.filter((entry) => entry.category === category);
}

/** Categories that currently have at least one visible entry. */
export function getActiveReferenceCategories() {
  const used = new Set(getVisibleReferences().map((entry) => entry.category));
  return referenceCategoryList.filter((category) => used.has(category.id));
}

export function hasOnlyPlaceholderReferences(): boolean {
  const visible = getVisibleReferences();
  return visible.length > 0 && visible.every((entry) => entry.status === "placeholder");
}
