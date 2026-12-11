import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ModeratorsOverview } from "@/components/moderators/moderators-overview";
import { moderatorsHref, moderatorsPageMeta } from "@/config/moderators-ui";
import { isModeratorDirectoryEnabled } from "@/data/moderators";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  const enabled = isModeratorDirectoryEnabled();

  return buildPageMetadata({
    title: moderatorsPageMeta.title,
    description: moderatorsPageMeta.description,
    path: moderatorsHref,
    robots: {
      index: enabled,
      follow: enabled,
    },
  });
}

export default function ModeratorsPage() {
  if (!isModeratorDirectoryEnabled()) {
    notFound();
  }

  return <ModeratorsOverview />;
}
