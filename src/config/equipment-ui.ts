import type { TitleLine } from "@/components/ui/display-title";

export const equipmentHref = "/technika";

export const equipmentPageMeta = {
  title: "Technika",
  description:
    "Technika GT Events pre ozvučenie a scénické osvetlenie. Prehľad kategórií a spôsob, ako skladáme kompletné riešenie podľa podujatia. Ukážky katalógu nie sú súpisom inventára.",
} as const;

export const equipmentHero = {
  lines: ["Technika", { muted: "pre", text: "scénu" }, "a zvuk"] satisfies TitleLine[],
  sideLabels: ["Technika", "GALLO / THÚR"],
  lede: "Katalóg je pripravený na potvrdené vybavenie. Kým budú doplnené konkrétne modely, nižšie sú jasne označené ukážky rozloženia — nie súpis inventára GT Events.",
  sampleNotice:
    "Zobrazené položky sú ukážky rozloženia. Nejde o potvrdené vybavenie spoločnosti a neznamenajú samostatný prenájom techniky.",
  emptyLede:
    "Konkrétne značky, modely a počty zatiaľ nie sú zverejnené. Po doplnení inventára sa tu objaví prehľadný katalóg podľa kategórií.",
} as const;

export const equipmentFilterAllLabel = "Všetky";

export const equipmentSampleBadge = "Ukážka rozloženia";

export const equipmentMissingManufacturer = "Výrobca bude doplnený";

export const equipmentMissingImageLabel = "Fotografia zariadenia zatiaľ nie je k dispozícii.";

export const equipmentSolution = {
  lines: ["Kompletné", { muted: "technické" }, "riešenie"] satisfies TitleLine[],
  lede: "Jednotlivé položky skladáme do jedného zabezpečenia podľa charakteru podujatia — ozvučenie, osvetlenie, ovládanie a nadväznosť na program. Rozsah vždy vychádza z dohody.",
} as const;
