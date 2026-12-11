import Link from "next/link";

import { ModeratorPortrait } from "@/components/moderators/moderator-portrait";
import { Button } from "@/components/ui/button";
import {
  buildModeratorInquiryHref,
  moderatorMissingField,
  moderatorProfileHref,
  moderatorSelectLabel,
} from "@/config/moderators-ui";
import { formatModeratorLanguages, getSpecializationLabel } from "@/data/moderators";
import type { ModeratorProfile } from "@/data/moderators/types";

type ModeratorCardProps = {
  profile: ModeratorProfile;
  number: number;
};

export function ModeratorCard({ profile, number }: ModeratorCardProps) {
  const languages = formatModeratorLanguages(profile.languages);
  const specializations = profile.specializations.map(getSpecializationLabel);
  const headingId = `moderator-${profile.slug}-nadpis`;

  return (
    <article aria-labelledby={headingId} className="flex h-full flex-col">
      <Link href={moderatorProfileHref(profile.slug)} className="group block">
        <ModeratorPortrait portrait={profile.portrait} fullName={profile.fullName} />
        <div className="mt-7 flex items-baseline justify-between gap-6">
          <h3
            id={headingId}
            className="font-display text-title font-medium uppercase transition-colors duration-300 group-hover:text-accent"
          >
            {profile.fullName}
          </h3>
          <span className="font-serif text-sm text-silver">
            No. {String(number).padStart(2, "0")}
          </span>
        </div>
        <p className="mt-2 font-serif text-[0.95rem] text-muted">{profile.role}</p>
      </Link>

      <p className="mt-5 text-[0.92rem] leading-[1.75] text-pretty text-muted">{profile.summary}</p>

      <dl className="mt-6 border-t border-border text-[0.88rem]">
        <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-3">
          <dt className="font-display text-[0.66rem] leading-6 tracking-[0.24em] text-muted uppercase">
            Podujatia
          </dt>
          <dd className="text-soft">
            {specializations.length > 0 ? specializations.join(", ") : moderatorMissingField}
          </dd>
        </div>
        <div className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-3">
          <dt className="font-display text-[0.66rem] leading-6 tracking-[0.24em] text-muted uppercase">
            Jazyky
          </dt>
          <dd className="text-soft">
            {languages.length > 0 ? languages.join(", ") : moderatorMissingField}
          </dd>
        </div>
      </dl>

      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 pt-1 lg:mt-auto lg:pt-8">
        <Button
          href={buildModeratorInquiryHref(profile.slug)}
          variant="primary"
          aria-label={`${moderatorSelectLabel}: ${profile.fullName}`}
        >
          {moderatorSelectLabel}
        </Button>
        <Button href={moderatorProfileHref(profile.slug)} variant="ghost">
          Profil
        </Button>
      </div>
    </article>
  );
}
