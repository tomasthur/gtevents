import type { EquipmentItem } from "@/data/equipment/types";

/**
 * Equipment catalog entries.
 *
 * To publish real inventory:
 * 1. Copy a sample block or start from this shape.
 * 2. Set status to "published".
 * 3. Fill manufacturer, model, description, specs, use cases, and image.
 * 4. Add availability only when confirmed.
 * 5. Add rental only if independentRentalEnabled is true in settings.ts.
 *
 * Current rows are layout samples only — not GT Events inventory.
 */
export const equipmentEntries: readonly EquipmentItem[] = [
  {
    id: "ukazka-zvuk",
    manufacturer: null,
    model: "Ukážková položka — ozvučenie",
    category: "zvuk",
    image: {
      src: "/images/atmosphere-rig.jpg",
      alt: "Ilustračné foto techniky. Ukážka rozloženia katalógu, nie inventár GT Events.",
    },
    description:
      "Ukážkový záznam pre layout katalógu. Výrobca, model a parametre sa doplnia až po potvrdení skutočného vybavenia.",
    specifications: [
      { label: "Parameter", value: "Doplníme" },
      { label: "Rozsah", value: "Doplníme" },
    ],
    useCases: ["konferencie", "firemné prezentácie", "kultúrne programy"],
    status: "sample",
  },
  {
    id: "ukazka-mix",
    manufacturer: null,
    model: "Ukážková položka — mixáž / mikrofón",
    category: "mix-mikrofon",
    image: {
      src: "/images/atmosphere-conference.jpg",
      alt: "Ilustračné foto pódia. Ukážka rozloženia katalógu, nie inventár GT Events.",
    },
    description:
      "Ukážka karty pre mixážne pulty a mikrofóny. Nejde o konkrétne zariadenie v inventári GT Events.",
    specifications: [{ label: "Typ", value: "Doplníme" }],
    useCases: ["reč na pódiu", "panelové diskusie", "moderovanie"],
    status: "sample",
  },
  {
    id: "ukazka-svetlo",
    manufacturer: null,
    model: "Ukážková položka — osvetlenie",
    category: "svetlo",
    image: {
      src: "/images/atmosphere-lights.jpg",
      alt: "Ilustračné foto svetelných lúčov. Ukážka rozloženia katalógu, nie inventár GT Events.",
    },
    description:
      "Ukážka položky svetelnej techniky. Fotografia je atmosférická ilustrácia, nie produktová dokumentácia inventára.",
    specifications: [
      { label: "Použitie", value: "Doplníme" },
      { label: "Ovládanie", value: "Doplníme" },
    ],
    useCases: ["javiskové programy", "firemné večery", "kultúrne podujatia"],
    status: "sample",
  },
  {
    id: "ukazka-ovladanie",
    manufacturer: null,
    model: "Ukážková položka — ovládanie",
    category: "ovladanie",
    image: null,
    description:
      "Ukážka položky bez fotografie — overuje prázdny stav obrázka. Skutočné ovládacie jednotky sa doplnia neskôr.",
    specifications: [],
    useCases: ["koordinácia techniky na podujatí"],
    status: "sample",
  },
];
