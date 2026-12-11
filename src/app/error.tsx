"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactHref, servicesHref } from "@/config/navigation";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("[app] Neočakávaná chyba stránky", error);
  }, [error]);

  return (
    <Container className="py-section" width="narrow">
      <SectionHeading
        as="h1"
        eyebrow="Chyba"
        title="Niečo sa pokazilo"
        lede="Stránku sa nepodarilo načítať. Skúste to znova, alebo pokračujte na inú časť webu."
      />
      <div className="mt-10 flex flex-wrap gap-4">
        <Button type="button" variant="inquiry" onClick={reset}>
          Skúsiť znova
        </Button>
        <Button href="/" variant="secondary">
          Úvod
        </Button>
        <Button href={servicesHref} variant="secondary">
          Služby
        </Button>
        <Button href={contactHref} variant="secondary">
          Kontakt
        </Button>
      </div>
    </Container>
  );
}
