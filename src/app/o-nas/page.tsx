import type { Metadata } from "next";

import { AboutClosingCta } from "@/components/about/about-closing-cta";
import { AboutEvents } from "@/components/about/about-events";
import { AboutIntro } from "@/components/about/about-intro";
import { AboutPartnership } from "@/components/about/about-partnership";
import { AboutPrinciples } from "@/components/about/about-principles";
import { FoundersSection } from "@/components/about/founder-profile";
import { aboutHref, aboutPageMeta, founders } from "@/config/about";
import { site } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbList, JsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: aboutPageMeta.title,
  description: aboutPageMeta.description,
  path: aboutHref,
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: site.name, path: "/" },
          { name: aboutPageMeta.title, path: aboutHref },
        ])}
      />
      <AboutIntro />
      <AboutPartnership />
      <FoundersSection founders={founders} />
      <AboutPrinciples />
      <AboutEvents />
      <AboutClosingCta />
    </>
  );
}
