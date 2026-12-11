import type { InquiryDeliveryProvider } from "@/lib/inquiry/delivery/types";
import type { InquiryPayload } from "@/lib/inquiry/types";
import { inquiryEventTypes, inquiryServiceOptions } from "@/config/inquiry";

function labelForEventType(value: InquiryPayload["eventType"]): string {
  return inquiryEventTypes.find((item) => item.value === value)?.label ?? value;
}

function labelsForServices(values: InquiryPayload["services"]): string {
  return values
    .map((value) => inquiryServiceOptions.find((item) => item.value === value)?.label ?? value)
    .join(", ");
}

function buildEmailText(payload: InquiryPayload): string {
  return [
    "Nový dopyt z webu GT Events",
    "",
    `Meno: ${payload.name}`,
    `Spoločnosť: ${payload.company ?? "—"}`,
    `E-mail: ${payload.email}`,
    `Telefón: ${payload.phone ?? "—"}`,
    `Typ podujatia: ${labelForEventType(payload.eventType)}`,
    `Dátum: ${payload.eventDate ?? "—"}`,
    `Miesto: ${payload.eventLocation}`,
    `Počet hostí: ${payload.guestCount ?? "—"}`,
    `Služby: ${labelsForServices(payload.services)}`,
    `Moderátor / prezentér: ${
      payload.presenter
        ? `${payload.presenter.fullName} (${payload.presenter.slug})`
        : "—"
    }`,
    "",
    "Podrobnosti:",
    payload.details,
  ].join("\n");
}

export const resendInquiryDelivery: InquiryDeliveryProvider = {
  id: "resend",
  async deliver(payload) {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const to = process.env.INQUIRY_TO_EMAIL?.trim();
    const from = process.env.INQUIRY_FROM_EMAIL?.trim();

    if (!apiKey || !to || !from) {
      return {
        ok: false,
        provider: "resend",
        code: "not_configured",
        error:
          "Resend nie je nakonfigurovaný. Nastavte RESEND_API_KEY, INQUIRY_TO_EMAIL a INQUIRY_FROM_EMAIL.",
      };
    }

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: payload.email,
          subject: `Dopyt: ${payload.name} — ${labelForEventType(payload.eventType)}`,
          text: buildEmailText(payload),
        }),
      });

      if (!response.ok) {
        const body = await response.text();
        console.error("[inquiry] Resend delivery failed", response.status, body.slice(0, 500));
        return {
          ok: false,
          provider: "resend",
          code: "delivery_failed",
          error: "E-mailové doručenie zlyhalo.",
        };
      }

      return { ok: true, provider: "resend" };
    } catch (error) {
      console.error("[inquiry] Resend request error", error);
      return {
        ok: false,
        provider: "resend",
        code: "delivery_failed",
        error: "E-mailové doručenie zlyhalo.",
      };
    }
  },
};
