import type { ReferenceCategoryId } from "@/data/references/types";

export const referenceCategories: Record<
  ReferenceCategoryId,
  { id: ReferenceCategoryId; label: string }
> = {
  firemne: { id: "firemne", label: "Firemné podujatia" },
  konferencie: { id: "konferencie", label: "Konferencie" },
  koncerty: { id: "koncerty", label: "Koncerty" },
  kulturne: { id: "kulturne", label: "Kultúrne podujatia" },
  samospravy: { id: "samospravy", label: "Podujatia samospráv" },
  sukromne: { id: "sukromne", label: "Súkromné oslavy" },
};

export const referenceCategoryList = Object.values(referenceCategories);

export function getCategoryLabel(id: ReferenceCategoryId): string {
  return referenceCategories[id].label;
}

export function isReferenceCategoryId(value: string): value is ReferenceCategoryId {
  return value in referenceCategories;
}
