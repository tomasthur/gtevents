import type { Metadata } from "next";

import { BrandValues } from "@/components/home/brand-values";
import { ContactCta } from "@/components/home/contact-cta";
import { FocusBlocks } from "@/components/home/focus-blocks";
import { Hero } from "@/components/home/hero";
import { HomeAdvantage } from "@/components/home/home-advantage";
import { ServiceTiles } from "@/components/home/service-tiles";
import { homePageMeta } from "@/config/seo";
import { buildOrganizationGraph, JsonLd } from "@/lib/seo/json-ld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: homePageMeta.title,
  absoluteTitle: homePageMeta.absoluteTitle,
  description: homePageMeta.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildOrganizationGraph()} />
      <Hero />
      <HomeAdvantage />
      <BrandValues />
      <FocusBlocks />
      <ServiceTiles />
      <ContactCta />
    </>
  );
}
