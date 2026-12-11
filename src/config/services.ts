import type { TitleLine } from "@/components/ui/display-title";
import { buildServiceInquiryHref } from "@/config/inquiry";
import { inquiryLabel } from "@/config/navigation";
import { site } from "@/config/site";

export const servicesPageMeta = {
  title: "Služby",
  description:
    "Prehľad služieb GT Events: ozvučenie, scénické osvetlenie, moderovanie a eventová produkcia pre firemné, kultúrne a verejné podujatia na Slovensku.",
} as const;

export const servicesHero = {
  lines: ["Služby", { muted: "pre", text: "celý" }, "event"] satisfies TitleLine[],
  sideLabels: ["Služby", site.signature],
  lede: "Nižšie nájdete prehľad oblastí, ktoré GT Events zabezpečuje. Text vám pomôže zvoliť vhodné riešenie — bez prehnaných sľubov a bez inventára, ktorý ešte nie je zverejnený.",
} as const;

export type ServiceDetail = {
  id: string;
  number: string;
  title: string;
  lede: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  image: {
    src: string;
    alt: string;
  };
};

export const serviceDetails: readonly ServiceDetail[] = [
  {
    id: "ozvucenie",
    number: "01",
    title: "Ozvučenie",
    lede: "Zrozumiteľný zvuk pre reč, prezentáciu, hudbu aj živé vystúpenie.",
    body: "Ozvučenie priestoru a pódia pripravujeme podľa charakteru programu. Cieľom je, aby publikum dobre počulo vystupujúcich a aby technika podporovala priebeh podujatia, nie aby bola stredobodom pozornosti.",
    ctaLabel: inquiryLabel,
    ctaHref: buildServiceInquiryHref("ozvucenie"),
    image: {
      src: "/images/atmosphere-conference.jpg",
      alt: "Ilustračné foto prázdneho konferenčného pódia. Nie je to realizácia GT Events.",
    },
  },
  {
    id: "osvetlenie",
    number: "02",
    title: "Osvetlenie",
    lede: "Scénické svetlo a svetelná atmosféra podľa typu podujatia.",
    body: "Osvetlenie nastavujeme tak, aby podporilo program, scénu a celkovú náladu. Od civilného svetla pre reč až po výraznejšie javiskové riešenie — vždy podľa dohody a charakteru eventu.",
    ctaLabel: inquiryLabel,
    ctaHref: buildServiceInquiryHref("osvetlenie"),
    image: {
      src: "/images/atmosphere-lights.jpg",
      alt: "Ilustračné foto svetelných lúčov na tmavom pódiu. Nie je to realizácia GT Events.",
    },
  },
  {
    id: "moderovanie",
    number: "03",
    title: "Moderovanie",
    lede: "Profesionálne vedenie programu na firemných aj verejných podujatiach.",
    body: "Moderovanie drží tempo, spája časti programu a pomáha publiku aj organizátorom orientovať sa v priebehu. Prácu prispôsobujeme tonu podujatia — od formálneho konferenčného formátu po spoločenský večer.",
    ctaLabel: inquiryLabel,
    ctaHref: buildServiceInquiryHref("moderovanie"),
    image: {
      src: "/images/atmosphere-hall.jpg",
      alt: "Ilustračné foto prázdneho hľadiska s reflektormi. Nie je to realizácia GT Events.",
    },
  },
  {
    id: "produkcia",
    number: "04",
    title: "Eventová produkcia",
    lede: "Ozvučenie, svetlo a moderovanie v jednej réžii — podľa rozsahu, ktorý si dohodnete.",
    body: "Keď podujatie potrebuje viac oblastí naraz, spojíme ich do jedného balíka: spoločné plánovanie, jedna komunikácia a zladený priebeh na mieste. V praxi vieme na kľúč pripraviť zvuk, svetelnú produkciu, moderátora aj kapelu — bez toho, aby ste museli skladať dodávateľov sami.",
    ctaLabel: inquiryLabel,
    ctaHref: buildServiceInquiryHref("produkcia"),
    image: {
      src: "/images/atmosphere-rig.jpg",
      alt: "Ilustračné foto svetelných reflektorov na konštrukcii. Nie je to súpis techniky GT Events.",
    },
  },
] as const;

export const servicesClosing = {
  lines: ["Neviete,", { muted: "čo", text: "presne" }, "potrebujete?"] satisfies TitleLine[],
  lede: "Napíšte krátky popis podujatia. Po doplnení kontaktných údajov na stránke zaradíme dopyt a spoločne vyberieme vhodný rozsah služieb.",
  ctaLabel: inquiryLabel,
  ctaHref: "/kontakt",
} as const;
