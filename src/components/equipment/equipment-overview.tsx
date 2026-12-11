import { Suspense } from "react";

import { EquipmentBrowse } from "@/components/equipment/equipment-browse";
import { EquipmentSolution } from "@/components/equipment/equipment-solution";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionLabel } from "@/components/ui/section-label";
import { equipmentHero } from "@/config/equipment-ui";
import {
  getActiveEquipmentCategories,
  getConfiguredEquipmentCategories,
  getVisibleEquipment,
  hasOnlySampleEquipment,
} from "@/data/equipment";

function EquipmentBrowseFallback() {
  return (
    <p className="text-sm text-muted" aria-live="polite">
      Načítavam katalóg…
    </p>
  );
}

export function EquipmentOverview() {
  const items = getVisibleEquipment();
  const samplesOnly = hasOnlySampleEquipment();
  const categories =
    items.length > 0 ? getActiveEquipmentCategories() : getConfiguredEquipmentCategories();

  return (
    <>
      <PageHero
        id="technika-uvod-nadpis"
        lines={equipmentHero.lines}
        sideLabels={equipmentHero.sideLabels}
        lede={<p>{items.length === 0 ? equipmentHero.emptyLede : equipmentHero.lede}</p>}
      >
        {samplesOnly ? (
          <p className="mt-10 max-w-[38rem] border-l-2 border-accent pl-5 text-[0.92rem] leading-[1.75] text-muted">
            {equipmentHero.sampleNotice}
          </p>
        ) : null}
      </PageHero>

      <section aria-labelledby="technika-katalog-nadpis" className="pb-section">
        <Container>
          <SectionLabel as="h2" id="technika-katalog-nadpis">
            Katalóg
          </SectionLabel>
          <div className="mt-14">
            {items.length === 0 ? (
              <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
                <p className="max-w-sm text-[0.95rem] leading-[1.8] text-muted lg:col-span-4">
                  Katalóg je pripravený. Po doplnení inventára sa položky zobrazia v mriežke podľa
                  kategórií.
                </p>
                <ul className="border-t border-border lg:col-span-8">
                  {categories.map((category) => (
                    <li
                      key={category.id}
                      className="border-b border-border py-5 font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-none font-medium uppercase"
                    >
                      {category.label}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Suspense fallback={<EquipmentBrowseFallback />}>
                <EquipmentBrowse
                  items={items}
                  categories={categories.map((category) => ({
                    id: category.id,
                    label: category.label,
                  }))}
                />
              </Suspense>
            )}
          </div>
        </Container>
      </section>

      <EquipmentSolution />
    </>
  );
}
