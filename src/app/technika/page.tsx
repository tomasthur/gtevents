import type { Metadata } from "next";

import { EquipmentOverview } from "@/components/equipment/equipment-overview";
import { equipmentHref, equipmentPageMeta } from "@/config/equipment-ui";
import { site } from "@/config/site";
import { hasOnlySampleEquipment } from "@/data/equipment";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbList, JsonLd } from "@/lib/seo/json-ld";

export function generateMetadata(): Metadata {
  const samplesOnly = hasOnlySampleEquipment();

  return buildPageMetadata({
    title: equipmentPageMeta.title,
    description: equipmentPageMeta.description,
    path: equipmentHref,
    robots: samplesOnly ? { index: false, follow: false } : undefined,
    image: {
      src: "/images/atmosphere-rig.jpg",
      alt: "Ilustračné foto svetelných reflektorov na konštrukcii. Atmosférický náhľad techniky GT Events, nie súpis inventára.",
    },
  });
}

export default function EquipmentPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: site.name, path: "/" },
          { name: equipmentPageMeta.title, path: equipmentHref },
        ])}
      />
      <EquipmentOverview />
    </>
  );
}
