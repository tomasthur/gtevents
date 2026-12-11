import type { EventReference } from "@/data/references/types";

/**
 * Portfolio entries.
 *
 * To publish a real event:
 * 1. Copy a block below.
 * 2. Set status to "published".
 * 3. Fill title, location, year, description, services, and images.
 * 4. Add a testimonial only when a client has approved the quote.
 *
 * Current rows are layout placeholders only — not GT Events realizations.
 */
export const referenceEntries: readonly EventReference[] = [
  {
    slug: "ukazka-konferencia",
    title: "Ukážka rozloženia — konferencia",
    category: "konferencie",
    location: null,
    year: null,
    description:
      "Tento záznam slúži len na vývoj a overenie galérie referencií. Nie je to realizácia GT Events. Po dodaní skutočných podujatí ho nahraďte alebo odstráňte.",
    services: ["Ozvučenie", "Scénické osvetlenie", "Moderovanie"],
    coverImage: {
      src: "/images/atmosphere-conference.jpg",
      alt: "Ilustračné foto prázdneho konferenčného pódia. Ukážka rozloženia, nie realizácia GT Events.",
      size: "feature",
    },
    gallery: [
      {
        src: "/images/atmosphere-conference.jpg",
        alt: "Ilustračné foto konferenčného pódia. Ukážka rozloženia, nie realizácia GT Events.",
        size: "wide",
      },
      {
        src: "/images/atmosphere-hall.jpg",
        alt: "Ilustračné foto hľadiska. Ukážka rozloženia, nie realizácia GT Events.",
        size: "standard",
      },
      {
        src: "/images/atmosphere-rig.jpg",
        alt: "Ilustračné foto svetelnej konštrukcie. Ukážka rozloženia, nie realizácia GT Events.",
        size: "tall",
      },
    ],
    status: "placeholder",
  },
  {
    slug: "ukazka-osvetlenie-javiska",
    title: "Ukážka rozloženia — javiskové osvetlenie",
    category: "kulturne",
    location: null,
    year: null,
    description:
      "Ukážkový záznam pre editorial layout referencií. Fotografie sú atmosférické ilustrácie, nie dokumentácia podujatia GT Events.",
    services: ["Scénické osvetlenie", "Ozvučenie"],
    coverImage: {
      src: "/images/atmosphere-lights.jpg",
      alt: "Ilustračné foto svetelných lúčov. Ukážka rozloženia, nie realizácia GT Events.",
      size: "tall",
    },
    gallery: [
      {
        src: "/images/atmosphere-lights.jpg",
        alt: "Ilustračné foto svetelných lúčov na pódiu. Ukážka rozloženia, nie realizácia GT Events.",
        size: "feature",
      },
      {
        src: "/images/hero-stage.jpg",
        alt: "Ilustračné foto prázdneho javiska. Ukážka rozloženia, nie realizácia GT Events.",
        size: "wide",
      },
    ],
    status: "placeholder",
  },
  {
    slug: "ukazka-firemne-podujatie",
    title: "Ukážka rozloženia — firemné podujatie",
    category: "firemne",
    location: null,
    year: null,
    description:
      "Placeholder pre karty a detail referencie. Klient, miesto, rok a hodnotenie zatiaľ nie sú doplnené, pretože nejde o skutočnú zákazku.",
    services: ["Ozvučenie", "Moderovanie", "Produkcia podujatí"],
    coverImage: {
      src: "/images/hero-stage.jpg",
      alt: "Ilustračné foto javiska. Ukážka rozloženia, nie realizácia GT Events.",
      size: "wide",
    },
    gallery: [
      {
        src: "/images/hero-stage.jpg",
        alt: "Ilustračné foto javiska s teplým svetlom. Ukážka rozloženia, nie realizácia GT Events.",
        size: "wide",
      },
      {
        src: "/images/atmosphere-conference.jpg",
        alt: "Ilustračné foto konferenčného priestoru. Ukážka rozloženia, nie realizácia GT Events.",
        size: "standard",
      },
      {
        src: "/images/atmosphere-hall.jpg",
        alt: "Ilustračné foto hľadiska. Ukážka rozloženia, nie realizácia GT Events.",
        size: "standard",
      },
      {
        src: "/images/atmosphere-rig.jpg",
        alt: "Ilustračné foto techniky. Ukážka rozloženia, nie realizácia GT Events.",
        size: "tall",
      },
    ],
    status: "placeholder",
  },
];
