import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { DisplayTitle } from "@/components/ui/display-title";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { equipmentSolution } from "@/config/equipment-ui";
import { inquiryHref, inquiryLabel, servicesHref } from "@/config/navigation";

export function EquipmentSolution() {
  return (
    <section aria-labelledby="technika-riesenie-nadpis" className="pb-section">
      <Container>
        <Reveal variant="soft">
          <SectionLabel>Riešenie</SectionLabel>
        </Reveal>
        <Reveal variant="rise" delay={80} className="mt-20">
          <DisplayTitle id="technika-riesenie-nadpis" lines={equipmentSolution.lines} />
          <div aria-hidden="true" className="reveal-rule rule mt-10 w-11 origin-left" />
          <p className="mt-9 max-w-[52rem] font-serif text-lead text-pretty text-soft">
            {equipmentSolution.lede}
          </p>

          <div className="mt-12 flex flex-col items-start gap-10">
            <Button href={inquiryHref} variant="primary">
              {inquiryLabel}
            </Button>

            <div>
              <p className="font-serif text-[0.95rem] text-muted">Podrobnejšie o službách</p>
              <ul className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-3">
                <li>
                  <Button href={`${servicesHref}#ozvucenie`} variant="ghost">
                    Ozvučenie
                  </Button>
                </li>
                <li aria-hidden="true" className="mx-3 hidden h-4 w-px bg-border-strong sm:block" />
                <li>
                  <Button href={`${servicesHref}#osvetlenie`} variant="ghost">
                    Osvetlenie
                  </Button>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
