import {
  inquiryEventTypes,
  inquiryServiceOptions,
  type InquiryEventTypeValue,
  type InquiryServiceValue,
} from "@/config/inquiry";
import { getModeratorForInquiry } from "@/data/moderators";
import type { InquiryFieldErrors, InquiryPayload } from "@/lib/inquiry/types";

const eventTypeValues = new Set(inquiryEventTypes.map((item) => item.value));
const serviceValues = new Set(inquiryServiceOptions.map((item) => item.value));

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s()/.-]{5,24}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function trim(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function normalizePhone(value: string): string | null {
  const cleaned = value.trim();
  if (!cleaned) {
    return null;
  }

  return cleaned.replace(/\s+/g, " ");
}

export type InquiryParseResult =
  | { ok: true; data: InquiryPayload }
  | { ok: false; fieldErrors: InquiryFieldErrors };

export function parseInquiryFormData(formData: FormData): InquiryParseResult {
  const fieldErrors: InquiryFieldErrors = {};

  const name = normalizeWhitespace(trim(formData.get("name")));
  const companyRaw = normalizeWhitespace(trim(formData.get("company")));
  const email = normalizeEmail(trim(formData.get("email")));
  const phoneRaw = trim(formData.get("phone"));
  const eventTypeRaw = trim(formData.get("eventType"));
  const eventDateRaw = trim(formData.get("eventDate"));
  const eventLocation = normalizeWhitespace(trim(formData.get("eventLocation")));
  const guestCountRaw = trim(formData.get("guestCount"));
  const details = normalizeWhitespace(trim(formData.get("details")));
  const presenterSlugRaw = trim(formData.get("presenterSlug")).toLowerCase();
  const privacyAccepted = formData.get("privacyAccepted") === "on" || formData.get("privacyAccepted") === "true";
  const services = formData
    .getAll("services")
    .map((value) => (typeof value === "string" ? value : ""))
    .filter(Boolean);

  const presenterProfile = presenterSlugRaw
    ? getModeratorForInquiry(presenterSlugRaw)
    : undefined;

  if (name.length < 2) {
    fieldErrors.name = "Zadajte meno a priezvisko (najmenej 2 znaky).";
  } else if (name.length > 120) {
    fieldErrors.name = "Meno je príliš dlhé.";
  }

  if (companyRaw.length > 160) {
    fieldErrors.company = "Názov spoločnosti je príliš dlhý.";
  }

  if (!email) {
    fieldErrors.email = "Zadajte e-mailovú adresu.";
  } else if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    fieldErrors.email = "Zadajte platnú e-mailovú adresu.";
  }

  const phone = normalizePhone(phoneRaw);
  if (phoneRaw && (!phone || !PHONE_PATTERN.test(phone))) {
    fieldErrors.phone = "Zadajte platné telefónne číslo alebo pole nechajte prázdne.";
  }

  if (!eventTypeValues.has(eventTypeRaw as InquiryEventTypeValue)) {
    fieldErrors.eventType = "Vyberte typ podujatia.";
  }

  let eventDate: string | null = null;
  if (eventDateRaw) {
    if (!DATE_PATTERN.test(eventDateRaw)) {
      fieldErrors.eventDate = "Zadajte dátum v tvare RRRR-MM-DD alebo pole nechajte prázdne.";
    } else {
      const parsed = new Date(`${eventDateRaw}T00:00:00`);
      if (Number.isNaN(parsed.getTime())) {
        fieldErrors.eventDate = "Zadajte platný dátum alebo pole nechajte prázdne.";
      } else {
        eventDate = eventDateRaw;
      }
    }
  }

  if (eventLocation.length < 2) {
    fieldErrors.eventLocation = "Zadajte miesto podujatia.";
  } else if (eventLocation.length > 200) {
    fieldErrors.eventLocation = "Miesto podujatia je príliš dlhé.";
  }

  let guestCount: number | null = null;
  if (guestCountRaw) {
    if (!/^\d{1,6}$/.test(guestCountRaw)) {
      fieldErrors.guestCount = "Zadajte počet hostí ako celé číslo, alebo pole nechajte prázdne.";
    } else {
      const parsed = Number.parseInt(guestCountRaw, 10);
      if (!Number.isFinite(parsed) || parsed < 1 || parsed > 100000) {
        fieldErrors.guestCount = "Zadajte počet hostí od 1 do 100000, alebo pole nechajte prázdne.";
      } else {
        guestCount = parsed;
      }
    }
  }

  const validServices = services.filter((value): value is InquiryServiceValue =>
    serviceValues.has(value as InquiryServiceValue),
  );
  if (validServices.length === 0) {
    fieldErrors.services = "Vyberte aspoň jednu požadovanú službu.";
  }

  if (details.length < 10) {
    fieldErrors.details = "Doplňte aspoň krátku správu (najmenej 10 znakov).";
  } else if (details.length > 4000) {
    fieldErrors.details = "Správa je príliš dlhá.";
  }

  if (!privacyAccepted) {
    fieldErrors.privacyAccepted = "Pre odoslanie dopytu je potrebný súhlas so spracovaním údajov.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return {
    ok: true,
    data: {
      name,
      company: companyRaw || null,
      email,
      phone,
      eventType: eventTypeRaw as InquiryEventTypeValue,
      eventDate,
      eventLocation,
      guestCount,
      services: validServices,
      details,
      privacyAccepted: true,
      presenter: presenterProfile
        ? { slug: presenterProfile.slug, fullName: presenterProfile.fullName }
        : null,
    },
  };
}

/** Shared client-side checks mirroring the server rules for immediate feedback. */
export function validateInquiryFields(input: {
  name: string;
  company: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  guestCount: string;
  services: string[];
  details: string;
  privacyAccepted: boolean;
}): InquiryFieldErrors {
  const formData = new FormData();
  formData.set("name", input.name);
  formData.set("company", input.company);
  formData.set("email", input.email);
  formData.set("phone", input.phone);
  formData.set("eventType", input.eventType);
  formData.set("eventDate", input.eventDate);
  formData.set("eventLocation", input.eventLocation);
  formData.set("guestCount", input.guestCount);
  formData.set("details", input.details);
  if (input.privacyAccepted) {
    formData.set("privacyAccepted", "on");
  }
  for (const service of input.services) {
    formData.append("services", service);
  }

  const result = parseInquiryFormData(formData);
  return result.ok ? {} : result.fieldErrors;
}
