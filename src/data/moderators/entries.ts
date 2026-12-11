import type { ModeratorProfile } from "@/data/moderators/types";

/**
 * Presenter / moderator profiles.
 *
 * To publish a real profile:
 * 1. Copy the shape below into this array.
 * 2. Use a unique slug (URL segment).
 * 3. Fill only confirmed facts — biography, languages, specializations, media.
 * 4. Set visibility to "public" (directory + profile) or "unlisted" (profile only).
 * 5. Leave availabilityNote null unless you have an approved wording.
 * 6. Enable the directory in settings.ts when ready.
 *
 * Do not add placeholder or invented presenters.
 *
 * Shape reference:
 * {
 *   slug: "meno-priezvisko",
 *   fullName: "Meno Priezvisko",
 *   role: "Moderátor a prezentér",
 *   summary: "Krátky faktický súhrn.",
 *   biography: "Dlhší životopis schválený osobou.",
 *   languages: ["sk"],
 *   specializations: ["konferencie", "firemne"],
 *   portrait: { src: "/images/moderators/meno.jpg", alt: "Meno Priezvisko" },
 *   gallery: [],
 *   videoLinks: [{ url: "https://…", label: "Ukázka prezentácie" }],
 *   visibility: "public",
 *   availabilityNote: null,
 * }
 */
export const moderatorEntries: readonly ModeratorProfile[] = [
  {
    slug: "tomas-thur",
    fullName: "Tomáš Thúr",
    role: "Moderátor a prezentér podujatí",
    summary:
      "Moderátor STVR s približne 15-ročnými skúsenosťami v médiách a na eventoch. Vedie program od folklórnych slávností cez firemné večery až po odborné zhromaždenia.",
    biography:
      "Tomáš Thúr (34) má zhruba 15-ročné skúsenosti s moderovaním a prácou v médiách. Niekoľko rokov pôsobil ako moderátor spravodajstva v rádiu Vlna, v rádiu Anténa Rock a v televízii Lux.\n\nAktuálne pracuje ako moderátor STVR. Štvrtý rok sprevádza divákov reláciou Televízna Regina, ktorá sa vysiela v priamom prenose od pondelka do štvrtka na Dvojke.\n\nOkrem televíznej práce moderuje mnohé eventy. Zo spoluprác v poslednom období napríklad Spišské folklórne slávnosti, Folklórne slávnosti Rejdová, Margecianske fajnoty, sériu talkshow Žena z Marsu s Michaelou Musilovou, otvorenie prvej analógovej simulovanej vesmírnej stanice vo hvezdárni v Rožňave, slávnostné valné zhromaždenie a vianočný večierok Východoslovenskej vodárenskej spoločnosti či mnohé dni obcí.\n\nSpolupracuje aj so spoločnosťou Osobný údaj, pre ktorú nahráva školenia určené ich klientom. Je spoluzakladateľom GT Events a na podujatiach spája programovú stránku s technickou réžiou.",
    languages: ["sk"],
    specializations: ["kulturne", "firemne", "samospravy", "konferencie", "galavecer"],
    portrait: null,
    gallery: [],
    videoLinks: [],
    visibility: "public",
    availabilityNote: null,
  },
];
