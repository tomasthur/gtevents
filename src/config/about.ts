import type { TitleLine } from "@/components/ui/display-title";
import { site } from "@/config/site";

export const aboutHref = "/o-nas";

export const aboutPageMeta = {
  title: "O nás",
  description:
    "O GT Events (GALLO / THÚR): Ľubo Gallo a Tomáš Thúr spájajú ozvučenie, techniku a moderovanie podujatí do jednej réžie pre klientov na Slovensku.",
} as const;

export type FounderPortrait = {
  src: string;
  alt: string;
};

export type FounderProfile = {
  id: string;
  /** Which letter of the GT mark this founder stands for. */
  initial: "g" | "t";
  fullName: string;
  role: string;
  summary: string;
  /** Set to a local image path when portraits are supplied. */
  portrait: FounderPortrait | null;
};

/**
 * Founder profiles and about-page copy.
 * Update biographies and portrait paths here — layout components stay unchanged.
 */
export const founders: readonly FounderProfile[] = [
  {
    id: "lubo-gallo",
    initial: "g",
    fullName: "Ľubo Gallo",
    role: "Zvukový technik a technický špecialista",
    summary:
      "Stojí za ozvučením a technickou stránkou podujatia. Rieši, aby zvuk, svetlo a technický priebeh držali spolu a podporovali program — nie aby ho prebíjali.",
    portrait: null,
  },
  {
    id: "tomas-thur",
    initial: "t",
    fullName: "Tomáš Thúr",
    role: "Moderátor a prezentér podujatí",
    summary:
      "Moderátor STVR s dlhoročnými skúsenosťami v rádiu, televízii a na eventoch. Vedie program od folklórnych a obecných podujatí po firemné večery a odborné zhromaždenia.",
    portrait: null,
  },
] as const;

export const aboutIntro = {
  lines: ["Dva pohľady.", { muted: "Jedna", text: "réžia" }] satisfies TitleLine[],
  sideLabels: ["O nás", site.signature],
  lede: "GT Events vzniká zo spojenia moderátora a zvukára. Podujatie drží pohromade vtedy, keď komunikácia na pódiu a technické zabezpečenie idú rovnakým smerom.",
} as const;

export const aboutFoundersLabel = "Zakladatelia";

export const aboutPartnership = {
  title: "Prečo spolu",
  lede: "Ľubo Gallo a Tomáš Thúr pokrývajú dve strany toho istého eventu: čo publikum počuje a čo na scéne prebieha. Jeden drží technickú istotu, druhý priebeh a atmosféru programu. Spoločne riešia podujatie ako celok — nie ako oddelené úlohy.",
} as const;

export const aboutPrinciples = {
  title: "Ako pracujeme",
  lede: "Štyri zásady, podľa ktorých pripravujeme a vedieme podujatia.",
  items: [
    {
      title: "Príprava",
      text: "Pred akciou si ujasníme priestor, program a technický rozsah. Menej prekvapení na mieste znamená pokojnejší priebeh.",
    },
    {
      title: "Spoľahlivosť",
      text: "Držíme dohodnutý rozsah a časovanie. Technika aj moderovanie majú byť pripravené vtedy, keď ich program potrebuje.",
    },
    {
      title: "Komunikácia",
      text: "Jasná dohoda pred podujatím a krátke, vecné rozhodnutia počas neho. Organizátor má vedieť, kto čo rieši.",
    },
    {
      title: "Detail",
      text: "Od zrozumiteľného zvuku po tempo vystúpení — výsledok stojí na maličkostiach, ktoré publikum cíti, aj keď ich nemenujú.",
    },
  ],
} as const;

export const aboutEvents = {
  title: "Pre koho pripravujeme eventy",
  lede: "Zabezpečujeme ozvučenie, scénické osvetlenie, moderovanie a produkciu v dohodnutom rozsahu pre tieto typy podujatí.",
  categories: [
    "Firemné podujatia",
    "Konferencie",
    "Koncerty",
    "Kultúrne podujatia",
    "Podujatia samospráv",
    "Súkromné oslavy",
  ],
} as const;

export const aboutClosing = {
  lines: ["Pripravujete", { muted: "svoje", text: "podujatie?" }] satisfies TitleLine[],
  lede: "Napíšte krátky popis eventu. Po doplnení kontaktných údajov zaradíme dopyt a navrhneme vhodný rozsah služieb.",
  ctaLabel: "Kontakt",
  ctaHref: "/kontakt",
} as const;

export const aboutPortraitPlaceholder = "Portrét bude doplnený.";
