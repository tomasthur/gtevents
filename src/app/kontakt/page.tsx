import type { Metadata } from "next";
import { Suspense } from "react";

import { InquiryFormLoader } from "@/components/inquiry/inquiry-form-loader";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionLabel } from "@/components/ui/section-label";
import { contactPageHref, inquiryPageCopy, inquiryPageMeta } from "@/config/inquiry";
import { contactDetails, displayContactValue, site } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbList, JsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = buildPageMetadata({
  title: inquiryPageMeta.title,
  description: inquiryPageMeta.description,
  path: contactPageHref,
});

type ContactPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: site.name, path: "/" },
          { name: inquiryPageMeta.title, path: contactPageHref },
        ])}
      />
      <PageHero
        id="kontakt-uvod-nadpis"
        lines={inquiryPageCopy.lines}
        sideLabels={inquiryPageCopy.sideLabels}
        lede={<p>{inquiryPageCopy.lede}</p>}
        wide
      >
        <dl className="mt-14 grid max-w-[48rem] gap-8 sm:grid-cols-2">
          {contactDetails.map((field) => (
            <div key={field.label} className="border-t border-border pt-5">
              <dt className="font-display text-[0.66rem] tracking-[0.28em] text-muted uppercase">
                {field.label}
              </dt>
              <dd className="mt-2 font-display text-2xl tracking-[0.02em] text-soft">
                {field.value ? (
                  <a
                    href={
                      field.label === "E-mail"
                        ? `mailto:${field.value}`
                        : `tel:${field.value.replace(/\s+/g, "")}`
                    }
                    className="transition-colors hover:text-accent"
                  >
                    {field.value}
                  </a>
                ) : (
                  displayContactValue(field.value)
                )}
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section aria-labelledby="kontakt-formular-nadpis" className="pb-section">
        <Container>
          <SectionLabel as="h2" id="kontakt-formular-nadpis">
            Formulár
          </SectionLabel>
          <div className="mx-auto mt-14 w-full max-w-[58rem]">
            <p className="mb-10 font-serif text-sm leading-relaxed text-silver">
              Polia označené hviezdičkou sú povinné. Údaje použijeme len na vybavenie dopytu.
            </p>
            <Suspense
              fallback={
                <p className="text-sm text-muted" aria-live="polite">
                  Načítavam formulár…
                </p>
              }
            >
              <InquiryFormLoader searchParams={searchParams} />
            </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}
