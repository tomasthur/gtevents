import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { aboutPartnership } from "@/config/about";

export function AboutPartnership() {
  return (
    <section aria-labelledby="o-nas-spolupraca-nadpis" className="pb-section">
      <Container>
        <Reveal variant="soft">
          <SectionLabel as="h2" id="o-nas-spolupraca-nadpis">
            {aboutPartnership.title}
          </SectionLabel>
        </Reveal>
        <div className="mt-14 grid gap-x-8 lg:grid-cols-12">
          <Reveal variant="rise" delay={100} className="lg:col-span-8 lg:col-start-5">
            <p className="font-serif text-[clamp(1.35rem,2.2vw,2rem)] leading-[1.5] text-pretty text-soft">
              {aboutPartnership.lede}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
