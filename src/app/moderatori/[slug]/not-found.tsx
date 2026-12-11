import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { moderatorsHref } from "@/config/moderators-ui";
import { site } from "@/config/site";
import { isModeratorDirectoryEnabled } from "@/data/moderators";

export const metadata: Metadata = {
  title: {
    absolute: `Profil sa nenašiel | ${site.name}`,
  },
  description: "Požadovaný profil moderátora neexistuje.",
};

export default function ModeratorNotFound() {
  return (
    <Container className="py-section" width="narrow">
      <SectionHeading
        as="h1"
        eyebrow="404"
        lede="Požadovaný profil moderátora neexistuje."
        title="Profil sa nenašiel"
      />
      <Button
        className="mt-10"
        href={isModeratorDirectoryEnabled() ? moderatorsHref : "/"}
        variant="secondary"
      >
        {isModeratorDirectoryEnabled() ? "Späť na adresár" : "Späť na úvod"}
      </Button>
    </Container>
  );
}
