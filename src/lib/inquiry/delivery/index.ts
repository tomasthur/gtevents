import { consoleInquiryDelivery } from "@/lib/inquiry/delivery/console";
import { resendInquiryDelivery } from "@/lib/inquiry/delivery/resend";
import type { InquiryDeliveryProvider, InquiryDeliveryResult } from "@/lib/inquiry/delivery/types";
import type { InquiryPayload } from "@/lib/inquiry/types";

function resolveProvider(): InquiryDeliveryProvider | null {
  const raw = (process.env.INQUIRY_DELIVERY_PROVIDER ?? "").trim().toLowerCase();

  if (!raw || raw === "none") {
    return null;
  }

  if (raw === "console") {
    return consoleInquiryDelivery;
  }

  if (raw === "resend") {
    return resendInquiryDelivery;
  }

  console.error(`[inquiry] Neznámy INQUIRY_DELIVERY_PROVIDER: ${raw}`);
  return null;
}

export async function deliverInquiry(payload: InquiryPayload): Promise<InquiryDeliveryResult> {
  const provider = resolveProvider();

  if (!provider) {
    return {
      ok: false,
      provider: "none",
      code: "not_configured",
      error:
        "Doručenie dopytu nie je nakonfigurované. Nastavte INQUIRY_DELIVERY_PROVIDER (console alebo resend).",
    };
  }

  return provider.deliver(payload);
}

export function getInquiryDeliveryStatus(): {
  configured: boolean;
  provider: string;
} {
  const provider = resolveProvider();
  return {
    configured: provider !== null,
    provider: provider?.id ?? "none",
  };
}
