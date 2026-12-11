import { ClosingCta } from "@/components/ui/closing-cta";
import { servicesClosing } from "@/config/services";

export function ServicesClosingCta() {
  return (
    <ClosingCta
      id="sluzby-zaver-nadpis"
      lines={servicesClosing.lines}
      lede={servicesClosing.lede}
      ctaLabel={servicesClosing.ctaLabel}
      ctaHref={servicesClosing.ctaHref}
    />
  );
}
