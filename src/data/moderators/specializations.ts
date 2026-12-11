import {
  moderatorSpecializationIds,
  type ModeratorSpecializationId,
} from "@/data/moderators/types";

export const moderatorSpecializations: Record<
  ModeratorSpecializationId,
  { id: ModeratorSpecializationId; label: string }
> = {
  firemne: { id: "firemne", label: "Firemné podujatia" },
  konferencie: { id: "konferencie", label: "Konferencie" },
  galavecer: { id: "galavecer", label: "Gala večery" },
  kulturne: { id: "kulturne", label: "Kultúrne podujatia" },
  samospravy: { id: "samospravy", label: "Podujatia samospráv" },
  sport: { id: "sport", label: "Športové podujatia" },
  stream: { id: "stream", label: "Online / stream" },
  ine: { id: "ine", label: "Iné formáty" },
};

export const moderatorSpecializationList = moderatorSpecializationIds.map(
  (id) => moderatorSpecializations[id],
);

export function getSpecializationLabel(id: ModeratorSpecializationId): string {
  return moderatorSpecializations[id].label;
}

export function isModeratorSpecializationId(value: string): value is ModeratorSpecializationId {
  return (moderatorSpecializationIds as readonly string[]).includes(value);
}
