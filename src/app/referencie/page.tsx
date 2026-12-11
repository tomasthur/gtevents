import type { Metadata } from "next";

import { ReferencesOverview } from "@/components/references/references-overview";
import { referencesHref, referencesPageMeta } from "@/config/references-ui";
import { site } from "@/config/site";
import { hasOnlyPlaceholderReferences } from "@/data/references";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbList, JsonLd } from "@/lib/seo/json-ld";

export function generateMetadata(): Metadata {
  const placeholdersOnly = hasOnlyPlaceholderReferences();

  return buildPageMetadata({
    title: referencesPageMeta.title,
    description: referencesPageMeta.description,
    path: referencesHref,
    robots: placeholdersOnly ? { index: false, follow: false } : undefined,
    image: {
      src: "/images/atmosphere-lights.jpg",
      alt: "Ilustračné foto svetelných lúčov. Atmosférický náhľad portfólia GT Events, nie dokumentácia konkrétnej referencie.",
    },
  });
}

export default function ReferencesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: site.name, path: "/" },
          { name: referencesPageMeta.title, path: referencesHref },
        ])}
      />
      <ReferencesOverview />
    </>
  );
}
