import {
  moderatorLanguageCodes,
  type ModeratorLanguageCode,
} from "@/data/moderators/types";

export const moderatorLanguageLabels: Record<ModeratorLanguageCode, string> = {
  sk: "Slovenčina",
  cs: "Čeština",
  en: "Angličtina",
  de: "Nemčina",
  hu: "Maďarčina",
  pl: "Poľština",
};

export function getLanguageLabel(code: ModeratorLanguageCode): string {
  return moderatorLanguageLabels[code];
}

export function isModeratorLanguageCode(value: string): value is ModeratorLanguageCode {
  return (moderatorLanguageCodes as readonly string[]).includes(value);
}
