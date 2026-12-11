import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { ServiceTile } from "@/components/ui/service-tile";
import { serviceTiles } from "@/config/home";

export function ServiceTiles() {
  return (
    <section aria-labelledby="sluzby-dlazdice-nadpis" className="pt-section">
      <Container>
        <Reveal variant="soft">
          <SectionLabel as="h2" id="sluzby-dlazdice-nadpis">
            {serviceTiles.label}
          </SectionLabel>
        </Reveal>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {serviceTiles.items.map((item, index) => (
            <Reveal key={item.number} as="li" variant="scale" delay={index * 90}>
              <ServiceTile
                href={item.href}
                number={item.number}
                title={item.title}
                image={item.image}
              />
            </Reveal>
          ))}
        </ul>
        <Reveal variant="fade" delay={200}>
          <p className="mt-6 font-serif text-sm text-silver">{serviceTiles.caption}</p>
        </Reveal>
      </Container>
    </section>
  );
}
