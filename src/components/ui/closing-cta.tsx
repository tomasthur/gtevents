import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { DisplayTitle, type TitleLine } from "@/components/ui/display-title";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { contactDetails, displayContactValue } from "@/config/site";

type ClosingCtaProps = {
  id: string;
  label?: string;
  lines: readonly TitleLine[];
  lede: string;
  ctaLabel: string;
  ctaHref: string;
};

export function ClosingCta({ id, label = "Kontakt", lines, lede, ctaLabel, ctaHref }: ClosingCtaProps) {
  return (
    <section aria-labelledby={id} className="pt-section pb-section">
      <Container>
        <Reveal variant="soft">
          <SectionLabel>{label}</SectionLabel>
        </Reveal>
        <div className="mt-20 grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <Reveal
            variant="soft"
            delay={120}
            className="order-2 space-y-8 lg:order-none lg:col-span-4 lg:self-end"
          >
            <dl className="space-y-8">
              {contactDetails.map((field) => (
                <div key={field.label}>
                  <dt className="font-display text-[0.66rem] tracking-[0.28em] text-muted uppercase">
                    {field.label}
                  </dt>
                  <dd className="mt-2 font-display text-2xl tracking-[0.02em] text-soft">
                    {displayContactValue(field.value)}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal variant="rise" delay={80} className="lg:col-span-8">
            <DisplayTitle id={id} lines={lines} />
            <div aria-hidden="true" className="reveal-rule rule mt-10 w-11 origin-left" />
            <p className="mt-9 max-w-[36rem] font-serif text-lead text-pretty text-soft">{lede}</p>
            <Button href={ctaHref} variant="primary" className="mt-12">
              {ctaLabel}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
