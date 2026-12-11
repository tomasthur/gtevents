"use server";

import { headers } from "next/headers";

import { deliverInquiry } from "@/lib/inquiry/delivery";
import { checkInquiryRateLimit, getInquiryClientKey } from "@/lib/inquiry/rate-limit";
import { isHoneypotTriggered, isSubmittedTooQuickly } from "@/lib/inquiry/security";
import type { InquiryActionState } from "@/lib/inquiry/types";
import { parseInquiryFormData } from "@/lib/inquiry/validation";

export const initialInquiryActionState: InquiryActionState = {
  status: "idle",
  message: null,
  fieldErrors: {},
};

export async function submitInquiry(
  _prevState: InquiryActionState,
  formData: FormData,
): Promise<InquiryActionState> {
  if (isHoneypotTriggered(formData) || isSubmittedTooQuickly(formData)) {
    return {
      status: "error",
      message: "Odoslanie sa nepodarilo. Skúste to znova o chvíľu.",
      fieldErrors: {},
    };
  }

  const requestHeaders = await headers();
  const rate = checkInquiryRateLimit(getInquiryClientKey(requestHeaders));
  if (!rate.ok) {
    return {
      status: "error",
      message: `Príliš veľa pokusov. Skúste to znova o približne ${rate.retryAfterSec} s.`,
      fieldErrors: {},
    };
  }

  const parsed = parseInquiryFormData(formData);
  if (!parsed.ok) {
    return {
      status: "error",
      message: "Skontrolujte vyznačené polia a skúste to znova.",
      fieldErrors: parsed.fieldErrors,
    };
  }

  const delivery = await deliverInquiry(parsed.data);
  if (!delivery.ok) {
    const message =
      delivery.code === "not_configured"
        ? "Dopyt sa nepodarilo odoslať: doručenie ešte nie je nastavené na serveri. Skúste neskôr alebo nás kontaktujte inak."
        : "Dopyt sa nepodarilo doručiť. Skúste to znova neskôr.";

    return {
      status: "error",
      message,
      fieldErrors: {
        form: delivery.error,
      },
    };
  }

  return {
    status: "success",
    message: "Dopyt bol prijatý.",
    fieldErrors: {},
  };
}
