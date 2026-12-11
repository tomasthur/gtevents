import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { homeAdvantage } from "@/config/home";

export function HomeAdvantage() {
  return (
    <section aria-labelledby="preco-my-nadpis" className="pb-section">
      <Container>
        <Reveal variant="soft">
          <SectionLabel as="h2" id="preco-my-nadpis">
            {homeAdvantage.label}
          </SectionLabel>
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <Reveal
            variant="rise"
            delay={80}
            className="lg:col-span-8 lg:col-start-5"
          >
            <p className="font-serif text-[clamp(1.35rem,2.2vw,2rem)] leading-[1.5] text-pretty text-soft">
              {homeAdvantage.lede}
            </p>
          </Reveal>
          <Reveal
            variant="soft"
            delay={180}
            className="max-w-xl lg:col-span-7 lg:col-start-5"
          >
            <p className="text-[0.95rem] leading-[1.8] text-pretty text-muted">
              {homeAdvantage.note}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
