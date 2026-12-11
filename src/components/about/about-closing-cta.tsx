import { ClosingCta } from "@/components/ui/closing-cta";
import { aboutClosing } from "@/config/about";

export function AboutClosingCta() {
  return (
    <ClosingCta
      id="o-nas-zaver-nadpis"
      lines={aboutClosing.lines}
      lede={aboutClosing.lede}
      ctaLabel={aboutClosing.ctaLabel}
      ctaHref={aboutClosing.ctaHref}
    />
  );
}
