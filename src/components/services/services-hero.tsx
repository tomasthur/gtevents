import { PageHero } from "@/components/ui/page-hero";
import { serviceDetails, servicesHero } from "@/config/services";

export function ServicesHero() {
  return (
    <PageHero
      id="sluzby-uvod-nadpis"
      lines={servicesHero.lines}
      sideLabels={servicesHero.sideLabels}
      lede={<p>{servicesHero.lede}</p>}
    >
      <nav aria-label="Prehľad služieb" className="mt-14">
        <ol className="flex flex-wrap gap-x-8 gap-y-3">
          {serviceDetails.map((service) => (
            <li key={service.id}>
              <a
                href={`#${service.id}`}
                className="group inline-flex items-baseline gap-2 font-display text-[0.78rem] tracking-[0.2em] text-muted uppercase transition-colors duration-300 hover:text-foreground"
              >
                <span className="font-serif text-xs tracking-normal text-silver">{service.number}</span>
                {service.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </PageHero>
  );
}
