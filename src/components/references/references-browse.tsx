"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";

import { ReferenceCard } from "@/components/references/reference-card";
import { ReferenceFilter } from "@/components/references/reference-filter";
import {
  filterReferencesByCategory,
  isReferenceCategoryId,
  type EventReference,
  type ReferenceCategoryId,
} from "@/data/references";

type CategoryOption = {
  id: ReferenceCategoryId;
  label: string;
};

type ReferencesBrowseProps = {
  references: readonly EventReference[];
  categories: readonly CategoryOption[];
};

export function ReferencesBrowse({ references, categories }: ReferencesBrowseProps) {
  const searchParams = useSearchParams();
  const raw = searchParams.get("kategoria");
  const activeCategory: ReferenceCategoryId | null =
    raw && isReferenceCategoryId(raw) ? raw : null;

  const filtered = useMemo(
    () => filterReferencesByCategory(references, activeCategory),
    [references, activeCategory],
  );

  return (
    <>
      <ReferenceFilter categories={categories} activeCategory={activeCategory} />
      {filtered.length === 0 ? (
        <p className="mt-block max-w-xl text-lead text-muted">
          V tejto kategórii zatiaľ nie sú zaradené žiadne referencie.
        </p>
      ) : (
        <div className="mt-block grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {filtered.map((reference, index) => (
            <ReferenceCard
              key={reference.slug}
              reference={reference}
              priority={index === 0}
            />
          ))}
        </div>
      )}
    </>
  );
}
