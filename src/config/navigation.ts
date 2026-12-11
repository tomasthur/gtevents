import { aboutHref } from "@/config/about";
import { equipmentHref } from "@/config/equipment-ui";
import { contactPageHref } from "@/config/inquiry";
import { referencesHref } from "@/config/references-ui";

export const contactHref = contactPageHref;

export const inquiryHref = contactHref;

/** CTA label for links to /kontakt — same destination as menu item Kontakt. */
export const inquiryLabel = "Kontakt";

export const servicesHref = "/sluzby";

export const homeHref = "/";

export { aboutHref, equipmentHref, referencesHref };

export type NavItem = {
  href: string;
  label: string;
};

/** Main menu — exactly five items as specified. */
export const navigation: readonly NavItem[] = [
  { href: homeHref, label: "Domov" },
  { href: aboutHref, label: "O nás" },
  { href: servicesHref, label: "Služby" },
  { href: equipmentHref, label: "Technika" },
  { href: contactHref, label: "Kontakt" },
] as const;

/** Split for centered-logo header (reference layout). */
export const navigationLeft = navigation.slice(0, 2);
export const navigationRight = navigation.slice(2);

export function sectionIdFromHref(href: string): string | null {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) {
    return null;
  }

  const id = href.slice(hashIndex + 1);
  return id.length > 0 ? id : null;
}
