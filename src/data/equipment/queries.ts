import { equipmentCategoryList } from "@/data/equipment/categories";
import { equipmentEntries } from "@/data/equipment/entries";
import { equipmentCatalogSettings } from "@/data/equipment/settings";
import type { EquipmentCategoryId, EquipmentItem } from "@/data/equipment/types";

export function getVisibleEquipment(): readonly EquipmentItem[] {
  return equipmentEntries.filter(
    (item) => item.status === "published" || item.status === "sample",
  );
}

export function getPublishedEquipment(): readonly EquipmentItem[] {
  return equipmentEntries.filter((item) => item.status === "published");
}

export function filterEquipmentByCategory(
  items: readonly EquipmentItem[],
  category: EquipmentCategoryId | null,
): readonly EquipmentItem[] {
  if (!category) {
    return items;
  }

  return items.filter((item) => item.category === category);
}

/** Categories that currently have at least one visible item. */
export function getActiveEquipmentCategories() {
  const used = new Set(getVisibleEquipment().map((item) => item.category));
  return equipmentCategoryList.filter((category) => used.has(category.id));
}

/** All configured categories — useful when the catalog is empty. */
export function getConfiguredEquipmentCategories() {
  return equipmentCategoryList;
}

export function hasOnlySampleEquipment(): boolean {
  const visible = getVisibleEquipment();
  return visible.length > 0 && visible.every((item) => item.status === "sample");
}

export function isIndependentRentalEnabled(): boolean {
  return equipmentCatalogSettings.independentRentalEnabled;
}

export function getEquipmentDisplayName(item: EquipmentItem): string {
  if (item.manufacturer) {
    return `${item.manufacturer} ${item.model}`;
  }

  return item.model;
}
