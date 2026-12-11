import { ClosingCta } from "@/components/ui/closing-cta";
import { homeContact } from "@/config/home";

export function ContactCta() {
  return (
    <ClosingCta
      id="domov-kontakt-nadpis"
      label={homeContact.label}
      lines={homeContact.lines}
      lede={homeContact.lede}
      ctaLabel={homeContact.ctaLabel}
      ctaHref={homeContact.ctaHref}
    />
  );
}
