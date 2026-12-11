import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Seal } from "@/components/ui/seal";
import { SectionLabel } from "@/components/ui/section-label";
import { brandValues } from "@/config/home";

export function BrandValues() {
  return (
    <section aria-labelledby="hodnoty-nadpis" className="pb-section">
      <Container>
        <Reveal variant="soft">
          <SectionLabel as="h2" id="hodnoty-nadpis">
            {brandValues.label}
          </SectionLabel>
        </Reveal>
        <ol className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3 lg:grid-cols-12">
          {brandValues.items.map((item, index) => (
            <Reveal
              key={item.number}
              as="li"
              variant="rise"
              delay={index * 110}
              className="max-w-xs lg:col-span-4"
            >
              <Seal>{item.number}</Seal>
              <h3 className="mt-8 font-display text-[1.05rem] font-medium tracking-[0.06em] uppercase">
                {item.title}
              </h3>
              <p className="mt-4 text-[0.92rem] leading-[1.75] text-pretty text-muted">
                {item.text}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
