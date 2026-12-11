import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { illustrationCaption } from "@/config/home";
import { moderatorsHref } from "@/config/moderators-ui";
import type { ServiceDetail } from "@/config/services";

type ServiceBlockProps = {
  service: ServiceDetail;
  priorityImage?: boolean;
};

export function ServiceBlock({ service, priorityImage = false }: ServiceBlockProps) {
  const headingId = `${service.id}-nadpis`;

  return (
    <section id={service.id} aria-labelledby={headingId} className="pb-section">
      <Container>
        <Reveal variant="soft">
          <SectionLabel>{`Služba č. ${Number(service.number)}`}</SectionLabel>
        </Reveal>
        <div className="mt-14 grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <Reveal variant="fade" delay={40} className="lg:col-span-4">
            <p
              aria-hidden="true"
              className="bg-linear-to-b from-white via-[#e9e9e9] to-[#5f6368] bg-clip-text font-display text-[clamp(6rem,13vw,12rem)] leading-[0.8] font-medium text-transparent"
            >
              {service.number}
            </p>
          </Reveal>

          <Reveal variant="rise" delay={100} className="lg:col-span-8">
            <h2
              id={headingId}
              className="font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98] font-medium uppercase"
            >
              {service.title}
            </h2>
            <div aria-hidden="true" className="reveal-rule rule mt-8 w-11 origin-left" />
            <p className="mt-8 max-w-[38rem] font-serif text-lead text-pretty text-soft">
              {service.lede}
            </p>
            <p className="mt-6 max-w-[38rem] text-[0.95rem] leading-[1.8] text-pretty text-muted">
              {service.body}
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5">
              <Button href={service.ctaHref} variant="outline">
                {service.ctaLabel}
              </Button>
              {service.id === "moderovanie" ? (
                <Button href={moderatorsHref} variant="ghost">
                  Vybrať moderátora
                </Button>
              ) : null}
            </div>

            <figure className="group mt-16">
              <div className="relative aspect-[16/9] overflow-hidden bg-surface">
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  priority={priorityImage}
                  className="object-cover brightness-[0.8] grayscale-[0.7] transition-[filter,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:brightness-95 group-hover:grayscale-0 motion-reduce:transition-none"
                />
              </div>
              <figcaption className="mt-4 font-serif text-sm text-silver">
                {illustrationCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
