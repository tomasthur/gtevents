import { PageHero } from "@/components/ui/page-hero";
import { aboutIntro } from "@/config/about";

export function AboutIntro() {
  return (
    <PageHero
      id="o-nas-uvod-nadpis"
      lines={aboutIntro.lines}
      sideLabels={aboutIntro.sideLabels}
      lede={<p>{aboutIntro.lede}</p>}
    />
  );
}
