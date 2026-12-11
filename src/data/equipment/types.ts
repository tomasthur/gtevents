/**
 * Equipment catalog model.
 * Add confirmed inventory in entries.ts — page components read through queries only.
 */

export const equipmentCategoryIds = [
  "zvuk",
  "mix-mikrofon",
  "svetlo",
  "ovladanie",
  "prislusenstvo",
] as const;

export type EquipmentCategoryId = (typeof equipmentCategoryIds)[number];

export type EquipmentImage = {
  src: string;
  alt: string;
};

export type EquipmentSpec = {
  label: string;
  value: string;
};

export type EquipmentAvailability = {
  /** Short status note, e.g. "Dostupné na dopyt". */
  note: string;
};

export type EquipmentRental = {
  /** Only rendered when catalog settings enable independent rental. */
  note: string;
};

export type EquipmentItem = {
  id: string;
  manufacturer: string | null;
  model: string;
  category: EquipmentCategoryId;
  image: EquipmentImage | null;
  description: string;
  specifications: readonly EquipmentSpec[];
  useCases: readonly string[];
  availability?: EquipmentAvailability;
  rental?: EquipmentRental;
  /**
   * `sample` — labeled layout sample, not company inventory.
   * `published` — confirmed equipment ready for the public catalog.
   */
  status: "sample" | "published";
};
