import type { TitleLine } from "@/components/ui/display-title";

export const contactPageHref = "/kontakt";

export const inquiryPageMeta = {
  title: "Kontakt",
  description:
    "Kontaktujte GT Events — nezáväzný dopyt na ozvučenie, osvetlenie, moderovanie alebo produkciu podujatia. Opíšte event, služby a prípadne aj moderátora.",
} as const;

export const inquiryPageCopy = {
  lines: ["Ozvite sa", { muted: "nám" }] satisfies TitleLine[],
  sideLabels: ["Kontakt", "GALLO / THÚR"],
  lede: "Opíšte podujatie, vyberte služby a prípadne aj moderátora. Po odoslaní dopyt spracujeme, keď je doručenie nakonfigurované na serveri.",
  privacyLabel:
    "Súhlasím so spracovaním osobných údajov za účelom vybavenia tohto dopytu. Podrobnosti o ochrane údajov zverejníme na stránke, keď bude text k dispozícii.",
  submitLabel: "Odoslať",
  submittingLabel: "Odosielam…",
  successTitle: "Správa bola prijatá",
  successBody: "Ďakujeme. Dopyt sme zaznamenali a ozveme sa podľa uvedeného kontaktu.",
  failureTitle: "Správu sa nepodarilo odoslať",
  moderatorLabel: "Moderátor",
  moderatorNoneLabel: "Bez preferencie — odporučíme",
  moderatorHint:
    "Voliteľné. Ak už viete, s kým chcete spolupracovať, vyberte profil. Služby môžete doplniť samostatne.",
  moderatorBrowseLabel: "Pozrieť ponuku moderátorov",
} as const;

export const inquiryEventTypes = [
  { value: "firemne", label: "Firemné podujatie" },
  { value: "konferencia", label: "Konferencia" },
  { value: "koncert", label: "Koncert" },
  { value: "kulturne", label: "Kultúrne podujatie" },
  { value: "samosprava", label: "Podujatie samosprávy" },
  { value: "sukromne", label: "Súkromná oslava" },
  { value: "ine", label: "Iné" },
] as const;

export const inquiryServiceOptions = [
  { value: "ozvucenie", label: "Ozvučenie" },
  { value: "osvetlenie", label: "Osvetlenie" },
  { value: "moderovanie", label: "Moderovanie" },
  { value: "produkcia", label: "Eventová produkcia" },
  { value: "ine", label: "Iné" },
] as const;

export type InquiryEventTypeValue = (typeof inquiryEventTypes)[number]["value"];
export type InquiryServiceValue = (typeof inquiryServiceOptions)[number]["value"];

/** Query param used on /kontakt to prefill a service checkbox. */
export const inquiryServiceQueryParam = "sluzba";

export function buildServiceInquiryHref(service: InquiryServiceValue): string {
  const params = new URLSearchParams({
    [inquiryServiceQueryParam]: service,
  });
  return `${contactPageHref}?${params.toString()}`;
}

export function isInquiryServiceValue(value: string): value is InquiryServiceValue {
  return inquiryServiceOptions.some((option) => option.value === value);
}
