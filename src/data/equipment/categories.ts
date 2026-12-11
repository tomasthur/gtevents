import type { EquipmentCategoryId } from "@/data/equipment/types";

export const equipmentCategories: Record<
  EquipmentCategoryId,
  { id: EquipmentCategoryId; label: string }
> = {
  zvuk: { id: "zvuk", label: "Zvuková technika" },
  "mix-mikrofon": { id: "mix-mikrofon", label: "Mixážne pulty a mikrofóny" },
  svetlo: { id: "svetlo", label: "Svetelná technika" },
  ovladanie: { id: "ovladanie", label: "Ovládanie a príslušenstvo" },
  prislusenstvo: { id: "prislusenstvo", label: "Ďalšie príslušenstvo" },
};

export const equipmentCategoryList = Object.values(equipmentCategories);

export function getEquipmentCategoryLabel(id: EquipmentCategoryId): string {
  return equipmentCategories[id].label;
}

export function isEquipmentCategoryId(value: string): value is EquipmentCategoryId {
  return value in equipmentCategories;
}
