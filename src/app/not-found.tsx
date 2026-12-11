import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutHref } from "@/config/about";
import { equipmentHref } from "@/config/equipment-ui";
import { contactHref, servicesHref } from "@/config/navigation";
import { referencesHref } from "@/config/references-ui";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: `Stránka sa nenašla | ${site.name}`,
  },
  description: "Požadovaná stránka neexistuje. Pokračujte na úvod, služby, referencie alebo kontakt.",
  robots: {
    index: false,
    follow: true,
  },
};

const helpfulLinks = [
  { href: "/", label: "Domov" },
  { href: aboutHref, label: "O nás" },
  { href: servicesHref, label: "Služby" },
  { href: equipmentHref, label: "Technika" },
  { href: contactHref, label: "Kontakt" },
  { href: referencesHref, label: "Referencie" },
] as const;

export default function NotFound() {
  return (
    <Container className="py-section" width="narrow">
      <SectionHeading
        as="h1"
        eyebrow="404"
        lede="Požadovaná stránka neexistuje alebo už nie je dostupná."
        title="Stránka sa nenašla"
      />
      <nav aria-label="Užitočné odkazy" className="mt-10">
        <ul className="flex flex-wrap gap-3">
          {helpfulLinks.map((link) => (
            <li key={link.href}>
              <Button href={link.href} variant="secondary">
                {link.label}
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}
