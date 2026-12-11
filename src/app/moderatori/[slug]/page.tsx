import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { ModeratorDetailFallback } from "@/components/moderators/moderator-detail-fallback";
import { ModeratorDetailLoader } from "@/components/moderators/moderator-detail-loader";
import { moderatorProfileHref, moderatorsPageMeta } from "@/config/moderators-ui";
import {
  getModeratorBySlug,
  getModeratorSlugs,
  isModeratorDirectoryEnabled,
} from "@/data/moderators";
import { buildPageMetadata } from "@/lib/seo/metadata";

type ModeratorDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

/**
 * Unknown slugs call notFound(). Instant validation treats that throw as a
 * failed segment render, so this route opts out of the check.
 */
export const instant = false;

/**
 * Cache Components requires generateStaticParams to return ≥1 path.
 * Until real profiles exist, we prerender a reserved sentinel that always 404s —
 * it is not a presenter profile.
 */
const BUILD_SENTINEL_SLUG = "_";

export function generateStaticParams() {
  const slugs = isModeratorDirectoryEnabled() ? getModeratorSlugs() : [];
  if (slugs.length > 0) {
    return slugs.map((slug) => ({ slug }));
  }

  return [{ slug: BUILD_SENTINEL_SLUG }];
}

export async function generateMetadata({
  params,
}: ModeratorDetailPageProps): Promise<Metadata> {
  if (!isModeratorDirectoryEnabled()) {
    return {
      title: "Profil sa nenašiel",
      robots: { index: false, follow: false },
    };
  }

  const { slug } = await params;
  const profile = getModeratorBySlug(slug);

  if (!profile) {
    return {
      title: "Profil sa nenašiel",
      robots: { index: false, follow: false },
    };
  }

  const title = `${profile.fullName} · ${moderatorsPageMeta.title}`;
  const description = profile.summary;
  const image = profile.portrait
    ? {
        src: profile.portrait.src,
        alt: profile.portrait.alt,
      }
    : undefined;

  return buildPageMetadata({
    title,
    description,
    path: moderatorProfileHref(profile.slug),
    robots: {
      index: profile.visibility === "public",
      follow: profile.visibility === "public",
    },
    ogType: "profile",
    image,
  });
}

export default async function ModeratorDetailPage({ params }: ModeratorDetailPageProps) {
  if (!isModeratorDirectoryEnabled()) {
    notFound();
  }

  return (
    <Suspense fallback={<ModeratorDetailFallback />}>
      <ModeratorDetailLoader params={params} />
    </Suspense>
  );
}
