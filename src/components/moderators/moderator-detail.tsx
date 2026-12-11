import Link from "next/link";

import { ModeratorGallery } from "@/components/moderators/moderator-gallery";
import { ModeratorPortrait } from "@/components/moderators/moderator-portrait";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import {
  buildModeratorInquiryHref,
  moderatorMissingField,
  moderatorSelectLabel,
  moderatorsHref,
} from "@/config/moderators-ui";
import { formatModeratorLanguages, getSpecializationLabel } from "@/data/moderators";
import type { ModeratorProfile } from "@/data/moderators/types";

type ModeratorDetailProps = {
  profile: ModeratorProfile;
};

export function ModeratorDetail({ profile }: ModeratorDetailProps) {
  const languages = formatModeratorLanguages(profile.languages);
  const specializations = profile.specializations.map(getSpecializationLabel);
  const facts = [
    {
      label: "Podujatia",
      value: specializations.length > 0 ? specializations.join(", ") : moderatorMissingField,
    },
    {
      label: "Jazyky",
      value: languages.length > 0 ? languages.join(", ") : moderatorMissingField,
    },
    ...(profile.availabilityNote ? [{ label: "Poznámka", value: profile.availabilityNote }] : []),
  ];

  return (
    <article>
      <section aria-labelledby="moderator-detail-nadpis" className="pt-10 pb-section md:pt-16">
        <Container>
          <Link
            href={moderatorsHref}
            className="group inline-flex items-center gap-4 font-display text-[0.72rem] tracking-[0.24em] text-muted uppercase transition-colors hover:text-foreground"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 30 10"
              className="h-2.5 w-7.5 rotate-180 fill-none stroke-current transition-transform duration-500 group-hover:-translate-x-1.5"
            >
              <path d="M0 5h28M24 1l4 4-4 4" strokeWidth="1.25" />
            </svg>
            Všetci moderátori
          </Link>

          <div className="mt-12 grid gap-x-8 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <ModeratorPortrait portrait={profile.portrait} fullName={profile.fullName} priority />
            </div>
            <div className="rise lg:col-span-7 lg:col-start-6">
              <p className="font-serif text-[0.95rem] text-muted">{profile.role}</p>
              <h1
                id="moderator-detail-nadpis"
                className="mt-4 font-display text-display font-medium tracking-display uppercase"
              >
                {profile.fullName}
              </h1>
              <div aria-hidden="true" className="rule mt-10 w-11" />
              <p className="mt-9 max-w-[38rem] font-serif text-lead text-pretty text-soft">
                {profile.summary}
              </p>

              <dl className="mt-12 max-w-[38rem] border-t border-border">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-border py-4"
                  >
                    <dt className="font-display text-[0.66rem] leading-6 tracking-[0.24em] text-muted uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-[0.95rem] text-soft">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <Button
                href={buildModeratorInquiryHref(profile.slug)}
                variant="primary"
                className="mt-12"
              >
                {`${moderatorSelectLabel} moderátora`}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="moderator-bio-nadpis" className="pb-section">
        <Container>
          <SectionLabel as="h2" id="moderator-bio-nadpis">
            Profil
          </SectionLabel>
          <div className="mt-14 grid gap-x-8 gap-y-16 lg:grid-cols-12">
            <p className="font-serif text-[clamp(1.2rem,1.8vw,1.6rem)] leading-[1.6] whitespace-pre-line text-pretty text-soft lg:col-span-7 lg:col-start-6">
              {profile.biography}
            </p>

            {profile.videoLinks.length > 0 ? (
              <div className="lg:col-span-7 lg:col-start-6">
                <p className="font-serif text-[0.95rem] text-muted">Video ukážky</p>
                <ul className="mt-4 border-t border-border">
                  {profile.videoLinks.map((video) => (
                    <li key={video.url} className="border-b border-border">
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block py-4 font-display text-xl uppercase transition-colors hover:text-accent"
                      >
                        {video.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {profile.gallery.length > 0 ? (
              <div className="lg:col-span-12">
                <p className="font-serif text-[0.95rem] text-muted">Galéria</p>
                <ModeratorGallery className="mt-6" images={profile.gallery} />
              </div>
            ) : null}
          </div>
        </Container>
      </section>
    </article>
  );
}
