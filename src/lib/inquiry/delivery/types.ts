import type { InquiryPayload } from "@/lib/inquiry/types";

export type InquiryDeliveryResult =
  | { ok: true; provider: string }
  | { ok: false; provider: string; error: string; code: "not_configured" | "delivery_failed" };

export type InquiryDeliveryProvider = {
  id: string;
  deliver: (payload: InquiryPayload) => Promise<InquiryDeliveryResult>;
};
