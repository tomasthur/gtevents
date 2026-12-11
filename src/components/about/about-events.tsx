import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { aboutEvents } from "@/config/about";

export function AboutEvents() {
  return (
    <section aria-labelledby="o-nas-podujatia-nadpis">
      <Container>
        <Reveal variant="soft">
          <SectionLabel>Podujatia</SectionLabel>
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <Reveal variant="rise" className="lg:col-span-4">
            <h2
              id="o-nas-podujatia-nadpis"
              className="font-display text-title font-medium tracking-[0.02em] uppercase"
            >
              {aboutEvents.title}
            </h2>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-[1.8] text-pretty text-muted">
              {aboutEvents.lede}
            </p>
          </Reveal>
          <ul className="border-t border-border lg:col-span-8">
            {aboutEvents.categories.map((category, index) => (
              <Reveal key={category} as="li" variant="soft" delay={index * 70}>
                <div className="group flex items-baseline gap-6 border-b border-border py-5 transition-colors duration-300 hover:text-accent md:gap-10">
                  <span className="w-8 font-serif text-sm text-silver group-hover:text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-none font-medium uppercase">
                    {category}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
