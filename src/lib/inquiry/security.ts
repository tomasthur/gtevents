const MIN_SUBMIT_MS = 2500;

export function isHoneypotTriggered(formData: FormData): boolean {
  const bait = formData.get("companyWebsite");
  return typeof bait === "string" && bait.trim().length > 0;
}

export function isSubmittedTooQuickly(formData: FormData): boolean {
  const startedAtRaw = formData.get("formStartedAt");
  if (typeof startedAtRaw !== "string" || !/^\d{10,16}$/.test(startedAtRaw)) {
    return true;
  }

  const startedAt = Number.parseInt(startedAtRaw, 10);
  if (!Number.isFinite(startedAt)) {
    return true;
  }

  const elapsed = Date.now() - startedAt;
  return elapsed < MIN_SUBMIT_MS || elapsed > 1000 * 60 * 60 * 24;
}
