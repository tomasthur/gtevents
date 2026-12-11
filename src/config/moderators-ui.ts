import type { TitleLine } from "@/components/ui/display-title";
import type { InquiryServiceValue } from "@/config/inquiry";
import { contactPageHref } from "@/config/inquiry";
import type { ModeratorProfile } from "@/data/moderators/types";

export const moderatorsHref = "/moderatori";

export const moderatorsPageMeta = {
  title: "Moderátori",
  description:
    "Moderátori a prezentéri, s ktorými GT Events spolupracuje. Profily, typy podujatí a výber moderátora priamo cez kontaktný formulár.",
} as const;

export const moderatorsHero = {
  lines: ["Moderátori", { muted: "pre", text: "vaše" }, "podujatie"] satisfies TitleLine[],
  sideLabels: ["Moderátori", "GALLO / THÚR"],
  lede: "Moderátori a prezentéri, s ktorými spolupracujeme. Vyberte si toho, kto sedí k vášmu podujatiu — alebo nám napíšte a odporučíme vhodného.",
  emptyTitle: "Adresár sa pripravuje",
  emptyLede:
    "Zatiaľ tu nie sú zverejnené profily. Keď budú k dispozícii, zobrazia sa na tejto stránke.",
} as const;

export const moderatorsSteps = {
  label: "Ako vybrať moderátora",
  items: [
    {
      title: "Vyberte si",
      text: "Prezrite si profily a filtrujte podľa typu podujatia.",
    },
    {
      title: "Pošlite dopyt",
      text: "Tlačidlo Vybrať otvorí kontaktný formulár s predvyplneným menom. Tam doplníte aj ďalšie služby.",
    },
    {
      title: "Potvrdíme termín",
      text: "Overíme dostupnosť a dohodneme rozsah moderovania aj techniky.",
    },
  ],
} as const;

export const moderatorsRecommend = {
  title: "Neviete, koho vybrať?",
  text: "Opíšte podujatie a publikum. Odporučíme moderátora, ktorý k nemu sedí.",
  ctaLabel: "Kontakt",
} as const;

export const moderatorSelectLabel = "Vybrať";

export const moderatorMissingField = "Doplníme";

export const moderatorMissingPortraitLabel = "Portrét zatiaľ nie je k dispozícii.";

export const moderatorInquiryServiceDefault: InquiryServiceValue = "moderovanie";

/** Query param used on /kontakt to prefill a selected presenter. */
export const moderatorInquiryQueryParam = "moderator";

export function buildModeratorInquiryHref(slug: string): string {
  const params = new URLSearchParams({
    [moderatorInquiryQueryParam]: slug,
  });
  return `${contactPageHref}?${params.toString()}`;
}

export function buildModeratorInquiryDefaults(profile: ModeratorProfile): {
  presenterSlug: string;
  presenterDisplayName: string;
  services: InquiryServiceValue[];
  details: string;
} {
  return {
    presenterSlug: profile.slug,
    presenterDisplayName: profile.fullName,
    services: [moderatorInquiryServiceDefault],
    details: `Preferovaný moderátor: ${profile.fullName}. Doplním nižšie rozsah služieb a detaily podujatia.`,
  };
}

export function moderatorProfileHref(slug: string): string {
  return `${moderatorsHref}/${slug}`;
}
