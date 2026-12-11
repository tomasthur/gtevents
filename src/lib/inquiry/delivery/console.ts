import type { InquiryDeliveryProvider } from "@/lib/inquiry/delivery/types";

export const consoleInquiryDelivery: InquiryDeliveryProvider = {
  id: "console",
  async deliver(payload) {
    console.info("[inquiry] Dopyt prijatý (console provider)", {
      name: payload.name,
      email: payload.email,
      eventType: payload.eventType,
      eventLocation: payload.eventLocation,
      services: payload.services,
      eventDate: payload.eventDate,
      guestCount: payload.guestCount,
      company: payload.company,
      phone: payload.phone,
      presenter: payload.presenter,
      detailsLength: payload.details.length,
    });

    return { ok: true, provider: "console" };
  },
};
