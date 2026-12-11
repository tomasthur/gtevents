import type { MetadataRoute } from "next";

import { equipmentHref } from "@/config/equipment-ui";
import { indexableStaticRoutes } from "@/config/seo";
import { moderatorsHref, moderatorProfileHref } from "@/config/moderators-ui";
import { referencesHref } from "@/config/references-ui";
import { hasOnlySampleEquipment } from "@/data/equipment";
import {
  getListedModerators,
  isModeratorDirectoryEnabled,
} from "@/data/moderators";
import { getPublishedReferences, hasOnlyPlaceholderReferences } from "@/data/references";
import { absoluteUrl } from "@/lib/seo/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = indexableStaticRoutes
    .filter((route) => {
      if (route.path === referencesHref && hasOnlyPlaceholderReferences()) {
        return false;
      }
      if (route.path === equipmentHref && hasOnlySampleEquipment()) {
        return false;
      }
      return true;
    })
    .map((route) => ({
      url: absoluteUrl(route.path),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    }));

  // Only confirmed portfolio entries — never placeholder layout samples.
  const referenceEntries: MetadataRoute.Sitemap = getPublishedReferences().map(
    (reference) => ({
      url: absoluteUrl(`${referencesHref}/${reference.slug}`),
      changeFrequency: "monthly",
      priority: 0.6,
    }),
  );

  const moderatorEntries: MetadataRoute.Sitemap =
    isModeratorDirectoryEnabled()
      ? [
          {
            url: absoluteUrl(moderatorsHref),
            changeFrequency: "weekly",
            priority: 0.6,
          },
          ...getListedModerators().map((profile) => ({
            url: absoluteUrl(moderatorProfileHref(profile.slug)),
            changeFrequency: "monthly" as const,
            priority: 0.5,
          })),
        ]
      : [];

  return [...staticEntries, ...referenceEntries, ...moderatorEntries];
}
