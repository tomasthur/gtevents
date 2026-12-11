import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Seal } from "@/components/ui/seal";
import { SectionLabel } from "@/components/ui/section-label";
import { aboutPrinciples } from "@/config/about";

export function AboutPrinciples() {
  return (
    <section aria-labelledby="o-nas-zasady-nadpis" className="pb-section">
      <Container>
        <Reveal variant="soft">
          <SectionLabel as="h2" id="o-nas-zasady-nadpis">
            {aboutPrinciples.title}
          </SectionLabel>
        </Reveal>
        <ol className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {aboutPrinciples.items.map((item, index) => (
            <Reveal
              key={item.title}
              as="li"
              variant="rise"
              delay={index * 100}
              className="max-w-xs"
            >
              <Seal>{`No. ${String(index + 1).padStart(2, "0")}`}</Seal>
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
