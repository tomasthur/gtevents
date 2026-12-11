import { aboutHref, aboutPageMeta } from "@/config/about";
import { equipmentHref, equipmentPageMeta } from "@/config/equipment-ui";
import { contactPageHref, inquiryPageMeta } from "@/config/inquiry";
import { referencesHref, referencesPageMeta } from "@/config/references-ui";
import { servicesHref } from "@/config/navigation";
import { servicesPageMeta } from "@/config/services";
import { site } from "@/config/site";

/** Default social preview asset (illustrative stage photo — not a client job). */
export const defaultOgImage = {
  src: "/images/hero-stage.jpg",
  alt: "Ilustračné foto prázdneho javiska s teplými reflektormi. Atmosférický náhľad GT Events, nie dokumentácia konkrétneho podujatia.",
  width: 1600,
  height: 900,
} as const;

export const homePageMeta = {
  title: "Ozvučenie, osvetlenie, moderovanie a produkcia podujatí",
  /** Absolute document title for the homepage (avoids duplicated brand in the template). */
  absoluteTitle: `${site.name} — ozvučenie, osvetlenie, moderovanie a produkcia podujatí`,
  description:
    "GT Events (GALLO / THÚR) zabezpečuje ozvučenie, scénické osvetlenie, moderovanie a produkciu podujatí na Slovensku. Kontakt pre firemné, kultúrne a verejné eventy.",
} as const;

export const seoLocale = "sk_SK";
export const seoLanguage = "sk";

/**
 * Public indexable routes used by sitemap and internal SEO helpers.
 * Detail pages for placeholders / drafts are excluded elsewhere.
 */
export const indexableStaticRoutes = [
  {
    path: "/",
    title: homePageMeta.absoluteTitle,
    description: homePageMeta.description,
    changeFrequency: "weekly" as const,
    priority: 1,
  },
  {
    path: servicesHref,
    title: servicesPageMeta.title,
    description: servicesPageMeta.description,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  },
  {
    path: referencesHref,
    title: referencesPageMeta.title,
    description: referencesPageMeta.description,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  },
  {
    path: equipmentHref,
    title: equipmentPageMeta.title,
    description: equipmentPageMeta.description,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  },
  {
    path: aboutHref,
    title: aboutPageMeta.title,
    description: aboutPageMeta.description,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  },
  {
    path: contactPageHref,
    title: inquiryPageMeta.title,
    description: inquiryPageMeta.description,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  },
] as const;

/** Map portfolio service labels to on-site service anchors. */
export const serviceLabelHrefs: Record<string, string> = {
  Ozvučenie: `${servicesHref}#ozvucenie`,
  "Scénické osvetlenie": `${servicesHref}#osvetlenie`,
  Osvetlenie: `${servicesHref}#osvetlenie`,
  Moderovanie: `${servicesHref}#moderovanie`,
  "Produkcia podujatí": `${servicesHref}#produkcia`,
  Produkcia: `${servicesHref}#produkcia`,
  "Eventová produkcia": `${servicesHref}#produkcia`,
};

export function hrefForServiceLabel(label: string): string | null {
  return serviceLabelHrefs[label] ?? null;
}
