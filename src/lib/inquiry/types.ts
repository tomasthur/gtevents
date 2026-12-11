import type { InquiryEventTypeValue, InquiryServiceValue } from "@/config/inquiry";

export type InquiryPresenterRef = {
  slug: string;
  fullName: string;
};

export type InquiryPayload = {
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  eventType: InquiryEventTypeValue;
  eventDate: string | null;
  eventLocation: string;
  guestCount: number | null;
  services: InquiryServiceValue[];
  details: string;
  privacyAccepted: true;
  /** Resolved from a valid public/unlisted moderator slug when present. */
  presenter: InquiryPresenterRef | null;
};

export type InquiryModeratorOption = {
  slug: string;
  fullName: string;
};

export type InquiryFormDefaults = {
  presenterSlug: string | null;
  presenterDisplayName: string | null;
  services: InquiryServiceValue[];
  details: string;
  /** Public (and optionally unlisted) moderators offered in the select. */
  moderatorOptions: readonly InquiryModeratorOption[];
};

export type InquiryFieldErrors = Partial<
  Record<
    | "name"
    | "company"
    | "email"
    | "phone"
    | "eventType"
    | "eventDate"
    | "eventLocation"
    | "guestCount"
    | "services"
    | "details"
    | "privacyAccepted"
    | "form",
    string
  >
>;

export type InquiryActionState = {
  status: "idle" | "success" | "error";
  message: string | null;
  fieldErrors: InquiryFieldErrors;
};
