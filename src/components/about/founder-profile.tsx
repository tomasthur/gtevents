import { FounderPortraitMedia } from "@/components/about/founder-portrait";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { aboutFoundersLabel, type FounderProfile } from "@/config/about";
import { moderatorProfileHref } from "@/config/moderators-ui";
import { getModeratorBySlug } from "@/data/moderators";

type FoundersSectionProps = {
  founders: readonly FounderProfile[];
};

export function FoundersSection({ founders }: FoundersSectionProps) {
  return (
    <section aria-labelledby="o-nas-zakladatelia-nadpis" className="pb-section">
      <Container>
        <Reveal variant="soft">
          <SectionLabel as="h2" id="o-nas-zakladatelia-nadpis">
            {aboutFoundersLabel}
          </SectionLabel>
        </Reveal>
        <ul className="mt-14 grid gap-x-8 gap-y-20 md:grid-cols-2">
          {founders.map((founder, index) => (
            <Reveal
              key={founder.id}
              as="li"
              id={founder.id}
              variant="rise"
              delay={index * 120}
            >
              <article aria-labelledby={`${founder.id}-nadpis`}>
                <FounderPortraitMedia
                  portrait={founder.portrait}
                  name={founder.fullName}
                  initial={founder.initial}
                  priority={index === 0}
                />
                <p className="mt-10 font-serif text-[0.95rem] text-muted">{founder.role}</p>
                <h3
                  id={`${founder.id}-nadpis`}
                  className="mt-3 font-display text-title font-medium tracking-[0.02em] uppercase"
                >
                  {founder.fullName}
                </h3>
                <p className="mt-5 max-w-lg text-[0.95rem] leading-[1.8] text-pretty text-muted">
                  {founder.summary}
                </p>
                {getModeratorBySlug(founder.id) ? (
                  <Button href={moderatorProfileHref(founder.id)} variant="ghost" className="mt-8">
                    Profil moderátora
                  </Button>
                ) : null}
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
