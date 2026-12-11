"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";

import { EquipmentCard } from "@/components/equipment/equipment-card";
import { EquipmentFilter } from "@/components/equipment/equipment-filter";
import {
  filterEquipmentByCategory,
  isEquipmentCategoryId,
  type EquipmentCategoryId,
  type EquipmentItem,
} from "@/data/equipment";

type CategoryOption = {
  id: EquipmentCategoryId;
  label: string;
};

type EquipmentBrowseProps = {
  items: readonly EquipmentItem[];
  categories: readonly CategoryOption[];
};

export function EquipmentBrowse({ items, categories }: EquipmentBrowseProps) {
  const searchParams = useSearchParams();
  const raw = searchParams.get("kategoria");
  const activeCategory: EquipmentCategoryId | null =
    raw && isEquipmentCategoryId(raw) ? raw : null;

  const filtered = useMemo(
    () => filterEquipmentByCategory(items, activeCategory),
    [items, activeCategory],
  );

  return (
    <>
      <EquipmentFilter categories={categories} activeCategory={activeCategory} />
      {filtered.length === 0 ? (
        <p className="mt-block max-w-xl text-lead text-muted">
          V tejto kategórii zatiaľ nie sú zaradené žiadne položky.
        </p>
      ) : (
        <div className="mt-block grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, index) => (
            <EquipmentCard key={item.id} item={item} priority={index < 2} />
          ))}
        </div>
      )}
    </>
  );
}
