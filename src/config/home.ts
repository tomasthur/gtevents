import type { TitleLine } from "@/components/ui/display-title";
import { moderatorsHref } from "@/config/moderators-ui";
import { contactHref, servicesHref } from "@/config/navigation";
import { site } from "@/config/site";

export const hero = {
  lines: ["Event podľa", { muted: "Vašich" }, "predstáv"] satisfies TitleLine[],
  lede: `${site.name} spája ozvučenie, scénické osvetlenie, moderovanie a produkciu do jednej réžie. Podujatie, ktoré znie čisto, vyzerá dobre a má jasný priebeh od prvého slova po posledný potlesk.`,
  sideLabels: ["Ozvučenie · Svetlo · Moderovanie", site.signature],
  ctaLabel: "Kontakt",
  ctaHref: contactHref,
} as const;

export const homeAdvantage = {
  label: "Prečo my",
  lede: "Agentúru vedú dvaja ľudia s dlhoročnými skúsenosťami v organizácii podujatí. Máme vlastnú techniku a priame vzťahy s moderátormi — event preto nezaťažujeme drahým prenájmom scény, svetiel ani prezentérov z tretích strán.",
  note: "Výsledná cena je tak spravidla nižšia než u agentúr, ktoré všetko nakupujú vonku.",
} as const;

export const brandValues = {
  label: "Naše hodnoty",
  items: [
    {
      number: "No. 01",
      title: "Technická istota",
      text: "Zvuk a svetlo pripravujeme podľa priestoru a programu, nie podľa šablóny. Technika má podporiť program, nie ho prebiť.",
    },
    {
      number: "No. 02",
      title: "Jedna réžia",
      text: "Moderovanie a technika idú spolu. Tempo programu a technický priebeh držia jeden smer a jednu komunikačnú linku.",
    },
    {
      number: "No. 03",
      title: "Jasná dohoda",
      text: "Rozsah, časovanie a zodpovednosti sú dohodnuté vopred. Menej prekvapení na mieste, pokojnejší priebeh.",
    },
  ],
} as const;

export const focusBlocks = [
  {
    id: "technika",
    glyph: "g",
    title: "Ozvučenie, svetlo a scéna",
    body: "Technickú stranu podujatia vedie Ľubo Gallo. Ozvučenie a scénické osvetlenie skladáme podľa priestoru, programu a atmosféry — aby publikum dobre počulo a scéna pôsobila presne tak, ako má.",
    href: `${servicesHref}#ozvucenie`,
    linkLabel: "Ozvučenie a osvetlenie",
  },
  {
    id: "moderovanie",
    glyph: "t",
    title: "Moderovanie a priebeh",
    body: "Program na pódiu vedie Tomáš Thúr, moderátor STVR s dlhoročnými skúsenosťami v rádiu, televízii a na eventoch. Drží tempo a prispôsobuje tón charakteru podujatia — od dní obcí a folklórnych slávností po firemné večery.",
    href: moderatorsHref,
    linkLabel: "Vybrať moderátora",
  },
] as const;

export const serviceTiles = {
  label: "Služby",
  caption: "Ilustračné fotografie. Nie sú to realizácie GT Events.",
  items: [
    {
      number: "01",
      title: "Ozvučenie",
      href: `${servicesHref}#ozvucenie`,
      image: {
        src: "/images/atmosphere-conference.jpg",
        alt: "Ilustračné foto konferenčného pódia. Nie je to realizácia GT Events.",
      },
    },
    {
      number: "02",
      title: "Osvetlenie",
      href: `${servicesHref}#osvetlenie`,
      image: {
        src: "/images/atmosphere-lights.jpg",
        alt: "Ilustračné foto javiskového osvetlenia. Nie je to realizácia GT Events.",
      },
    },
    {
      number: "03",
      title: "Moderovanie",
      href: `${servicesHref}#moderovanie`,
      image: {
        src: "/images/atmosphere-hall.jpg",
        alt: "Ilustračné foto hľadiska s reflektormi. Nie je to realizácia GT Events.",
      },
    },
    {
      number: "04",
      title: "Produkcia",
      href: `${servicesHref}#produkcia`,
      image: {
        src: "/images/atmosphere-rig.jpg",
        alt: "Ilustračné foto svetelnej konštrukcie. Nie je to súpis techniky GT Events.",
      },
    },
  ],
} as const;

export const homeContact = {
  label: "Kontakt",
  lines: ["Pripravujete", { muted: "svoje", text: "podujatie?" }] satisfies TitleLine[],
  lede: "Napíšte nám krátky popis podujatia — termín, miesto a čo potrebujete zabezpečiť. Navrhneme vhodný rozsah služieb.",
  ctaLabel: "Kontakt",
  ctaHref: contactHref,
} as const;

export const illustrationCaption = "Ilustračné foto. Nie je to realizácia GT Events.";
