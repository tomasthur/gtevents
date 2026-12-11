import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { DisplayTitle, type TitleLine } from "@/components/ui/display-title";
import { SideLabels } from "@/components/ui/side-labels";
import { site } from "@/config/site";

type PageHeroProps = {
  id: string;
  lines: readonly TitleLine[];
  lede: ReactNode;
  sideLabels?: readonly string[];
  /** Slightly wider content column and lede measure (e.g. Kontakt). */
  wide?: boolean;
  children?: ReactNode;
};

/**
 * Left margin carries vertical captions; headline, rule and lede share one
 * left edge at the start of column five (or four when wide).
 */
export function PageHero({
  id,
  lines,
  lede,
  sideLabels = [site.signature],
  wide = false,
  children,
}: PageHeroProps) {
  return (
    <section aria-labelledby={id} className="pt-10 pb-section md:pt-16 lg:pt-20">
      <Container>
        <div className="grid gap-x-8 lg:grid-cols-12">
          <div
            className={
              wide
                ? "hidden lg:col-span-3 lg:flex lg:items-end lg:pb-2"
                : "hidden lg:col-span-4 lg:flex lg:items-end lg:pb-2"
            }
          >
            <SideLabels labels={sideLabels} />
          </div>
          <div className={wide ? "rise lg:col-span-9" : "rise lg:col-span-8"}>
            <p className="mb-8 font-display text-[0.66rem] tracking-[0.32em] text-muted uppercase lg:hidden">
              {sideLabels[sideLabels.length - 1]}
            </p>
            <DisplayTitle as="h1" id={id} size="hero" lines={lines} />
            <div aria-hidden="true" className="rule mt-10 w-11 md:mt-14" />
            <div
              className={
                wide
                  ? "mt-9 max-w-[48rem] font-serif text-lead text-pretty text-soft md:mt-11"
                  : "mt-9 max-w-[38rem] font-serif text-lead text-pretty text-soft md:mt-11"
              }
            >
              {lede}
            </div>
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
