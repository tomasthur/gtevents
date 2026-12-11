import { Suspense } from "react";

import { ReferenceCard } from "@/components/references/reference-card";
import { ReferencesBrowse } from "@/components/references/references-browse";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionLabel } from "@/components/ui/section-label";
import { servicesHref } from "@/config/navigation";
import { referencesHero } from "@/config/references-ui";
import { site } from "@/config/site";
import {
  getActiveReferenceCategories,
  getVisibleReferences,
  hasOnlyPlaceholderReferences,
} from "@/data/references";

function ReferencesBrowseFallback({
  references,
}: {
  references: ReturnType<typeof getVisibleReferences>;
}) {
  return (
    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
      {references.map((reference, index) => (
        <ReferenceCard key={reference.slug} reference={reference} priority={index === 0} />
      ))}
    </div>
  );
}

export function ReferencesOverview() {
  const references = getVisibleReferences();
  const categories = getActiveReferenceCategories();
  const placeholdersOnly = hasOnlyPlaceholderReferences();

  return (
    <>
      <PageHero
        id="referencie-uvod-nadpis"
        lines={[referencesHero.title]}
        sideLabels={["Referencie", site.signature]}
        lede={<p>{referencesHero.lede}</p>}
      >
        {placeholdersOnly ? (
          <p className="mt-10 max-w-[38rem] border-l-2 border-accent pl-5 text-[0.92rem] leading-[1.75] text-muted">
            {referencesHero.placeholderNotice}
          </p>
        ) : null}
      </PageHero>

      <section aria-labelledby="referencie-zoznam-nadpis" className="pb-section">
        <Container>
          <SectionLabel as="h2" id="referencie-zoznam-nadpis" className="mb-14">
            Zoznam referencií
          </SectionLabel>
          <Suspense fallback={<ReferencesBrowseFallback references={references} />}>
            <ReferencesBrowse
              references={references}
              categories={categories.map((category) => ({
                id: category.id,
                label: category.label,
              }))}
            />
          </Suspense>
          <div className="mt-block max-w-2xl border-t border-border pt-10">
            <h2 className="font-display text-title font-medium uppercase">Služby k referenciám</h2>
            <p className="mt-4 text-[0.95rem] leading-[1.8] text-pretty text-muted">
              Každá potvrdená referencia vychádza z dohodnutého rozsahu ozvučenia, osvetlenia,
              moderovania alebo produkcie. Detail služieb nájdete na samostatnej stránke.
            </p>
            <Button href={servicesHref} variant="secondary" className="mt-8">
              Prehľad služieb
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
