import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { hero } from "@/config/home";

export function Hero() {
  return (
    <PageHero id="domov-nadpis" lines={hero.lines} lede={<p>{hero.lede}</p>} sideLabels={hero.sideLabels}>
      <div className="mt-12">
        <Button href={hero.ctaHref} variant="outline">
          {hero.ctaLabel}
        </Button>
      </div>
    </PageHero>
  );
}
