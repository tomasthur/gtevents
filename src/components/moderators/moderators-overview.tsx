import { ModeratorCard } from "@/components/moderators/moderator-card";
import { ModeratorsBrowse } from "@/components/moderators/moderators-browse";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Seal } from "@/components/ui/seal";
import { SectionLabel } from "@/components/ui/section-label";
import { contactHref } from "@/config/navigation";
import { moderatorsHero, moderatorsRecommend, moderatorsSteps } from "@/config/moderators-ui";
import { getActiveModeratorSpecializations, getListedModerators } from "@/data/moderators";

export function ModeratorsOverview() {
  const profiles = getListedModerators();
  const filters = getActiveModeratorSpecializations();

  return (
    <>
      <PageHero
        id="moderatori-nadpis"
        lines={moderatorsHero.lines}
        sideLabels={moderatorsHero.sideLabels}
        lede={<p>{moderatorsHero.lede}</p>}
      />

      <section aria-labelledby="moderatori-zoznam-nadpis" className="pb-section">
        <Container>
          <SectionLabel as="h2" id="moderatori-zoznam-nadpis" className="mb-14">
            Naši moderátori
          </SectionLabel>
          {profiles.length === 0 ? (
            <div className="max-w-2xl border-l-2 border-accent pl-5">
              <h3 className="font-display text-title font-medium uppercase">
                {moderatorsHero.emptyTitle}
              </h3>
              <p className="mt-4 text-[0.95rem] leading-[1.8] text-pretty text-muted">
                {moderatorsHero.emptyLede}
              </p>
            </div>
          ) : (
            <ModeratorsBrowse
              filters={filters}
              items={profiles.map((profile, index) => ({
                slug: profile.slug,
                specializations: profile.specializations,
                card: <ModeratorCard profile={profile} number={index + 1} />,
              }))}
            />
          )}
        </Container>
      </section>

      <section aria-labelledby="moderatori-postup-nadpis" className="pb-section">
        <Container>
          <SectionLabel as="h2" id="moderatori-postup-nadpis">
            {moderatorsSteps.label}
          </SectionLabel>
          <ol className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {moderatorsSteps.items.map((step, index) => (
              <li key={step.title} className="max-w-xs">
                <Seal>{`No. ${String(index + 1).padStart(2, "0")}`}</Seal>
                <h3 className="mt-8 font-display text-[1.05rem] font-medium tracking-[0.06em] uppercase">
                  {step.title}
                </h3>
                <p className="mt-4 text-[0.92rem] leading-[1.75] text-pretty text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="moderatori-odporucanie-nadpis" className="pb-section">
        <Container>
          <div className="grid gap-x-8 gap-y-8 border-t border-border-strong pt-14 lg:grid-cols-12">
            <h2
              id="moderatori-odporucanie-nadpis"
              className="font-display text-title font-medium uppercase lg:col-span-4"
            >
              {moderatorsRecommend.title}
            </h2>
            <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between lg:col-span-8">
              <p className="max-w-md font-serif text-lead text-pretty text-soft">
                {moderatorsRecommend.text}
              </p>
              <Button href={contactHref} variant="outline" className="shrink-0">
                {moderatorsRecommend.ctaLabel}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
