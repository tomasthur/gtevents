export const site = {
  name: "GT Events",
  signature: "GALLO / THÚR",
  description:
    "GT Events zabezpečuje ozvučenie, scénické osvetlenie, moderovanie a produkciu podujatí pre firemné podujatia, kultúrne podujatia, koncerty, konferencie, samosprávy, hotely a súkromných klientov.",
  shortDescription:
    "Ozvučenie, scénické osvetlenie, moderovanie a produkcia podujatí s dôrazom na detail a atmosféru.",
} as const;

export const services = [
  "Ozvučenie podujatí",
  "Scénické osvetlenie",
  "Moderovanie podujatí",
  "Produkcia podujatí",
] as const;

/**
 * Contact values stay null until real details are supplied.
 * Footer and contact sections read from here only.
 */
export const contactDetails = [
  { label: "E-mail", value: null as string | null },
  { label: "Telefón", value: null as string | null },
] as const;

export const contactPlaceholder = "Doplníme";

/** Only entries with a real href are rendered as links. */
export const socialLinks = [
  { label: "Instagram", href: null as string | null },
  { label: "Facebook", href: null as string | null },
  { label: "LinkedIn", href: null as string | null },
] as const;

/**
 * Legal documents stay unlabeled as links until a real path or URL exists.
 */
export const legalDocuments = [
  {
    label: "Ochrana osobných údajov",
    href: null as string | null,
    status: "Text zatiaľ nie je zverejnený",
  },
  {
    label: "Firemné a právne údaje",
    href: null as string | null,
    status: "Údaje zatiaľ nie sú dodané",
  },
] as const;

export function displayContactValue(value: string | null): string {
  return value ?? contactPlaceholder;
}

export function publishedSocialLinks(): { label: string; href: string }[] {
  return socialLinks.flatMap((item) =>
    typeof item.href === "string" && item.href.length > 0
      ? [{ label: item.label, href: item.href }]
      : [],
  );
}
