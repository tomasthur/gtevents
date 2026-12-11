import type { Metadata } from "next";

import { ServiceBlock } from "@/components/services/service-block";
import { ServicesClosingCta } from "@/components/services/services-closing-cta";
import { ServicesHero } from "@/components/services/services-hero";
import { servicesHref } from "@/config/navigation";
import { serviceDetails, servicesPageMeta } from "@/config/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbList, buildServicesPageGraph, JsonLd } from "@/lib/seo/json-ld";
import { site } from "@/config/site";

export const metadata: Metadata = buildPageMetadata({
  title: servicesPageMeta.title,
  description: servicesPageMeta.description,
  path: servicesHref,
  image: {
    src: "/images/atmosphere-conference.jpg",
    alt: "Ilustračné foto konferenčného pódia. Atmosférický náhľad služieb GT Events, nie dokumentácia konkrétneho podujatia.",
  },
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={buildServicesPageGraph()} />
      <JsonLd
        data={buildBreadcrumbList([
          { name: site.name, path: "/" },
          { name: servicesPageMeta.title, path: servicesHref },
        ])}
      />
      <ServicesHero />
      {serviceDetails.map((service, index) => (
        <ServiceBlock key={service.id} service={service} priorityImage={index === 0} />
      ))}
      <ServicesClosingCta />
    </>
  );
}
