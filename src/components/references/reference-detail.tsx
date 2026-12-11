import { ReferenceGalleryGrid } from "@/components/references/reference-gallery-grid";
import { ReferenceMedia } from "@/components/references/reference-media";
import { ReferenceMeta } from "@/components/references/reference-meta";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { hrefForServiceLabel } from "@/config/seo";
import { inquiryHref, inquiryLabel, servicesHref } from "@/config/navigation";
import {
  referencePlaceholderBadge,
  referencesHref,
} from "@/config/references-ui";
import { getCategoryLabel, type EventReference } from "@/data/references";
import { site } from "@/config/site";
import { buildBreadcrumbList, JsonLd } from "@/lib/seo/json-ld";

type ReferenceDetailProps = {
  reference: EventReference;
};

export function ReferenceDetail({ reference }: ReferenceDetailProps) {
  const isPlaceholder = reference.status === "placeholder";
  const galleryCaption = isPlaceholder
    ? "Ilustračné foto. Ukážka rozloženia, nie realizácia GT Events."
    : undefined;
  const servicesHeading = isPlaceholder
    ? "Služby v ukážke rozloženia"
    : "Zabezpečené služby";

  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: site.name, path: "/" },
          { name: "Referencie", path: referencesHref },
          {
            name: reference.title,
            path: `${referencesHref}/${reference.slug}`,
          },
        ])}
      />
      <section aria-labelledby="referencia-nadpis" className="border-b border-border">
        <Container className="py-section" width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-brand text-silver uppercase">
                {getCategoryLabel(reference.category)}
              </p>
              {isPlaceholder ? (
                <p className="mt-4 text-xs font-medium tracking-brand text-gold uppercase">
                  {referencePlaceholderBadge}
                </p>
              ) : null}
              <h1
                id="referencia-nadpis"
                className="mt-5 font-display text-display tracking-display text-balance"
              >
                {reference.title}
              </h1>
              <p className="mt-6 max-w-xl text-lead text-pretty">{reference.description}</p>
            </div>
            <div className="lg:col-span-7">
              <ReferenceMedia
                src={reference.coverImage.src}
                alt={reference.coverImage.alt}
                sizes="(min-width: 1024px) 58vw, 100vw"
                priority
                mediaClassName="aspect-[16/10] lg:aspect-[5/3]"
                caption={galleryCaption}
              />
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="referencia-info-nadpis" className="border-b border-border py-section">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="referencia-info-nadpis" className="font-display text-heading tracking-display">
                Informácie o podujatí
              </h2>
              <ReferenceMeta reference={reference} className="mt-8" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h2 className="font-display text-heading tracking-display">{servicesHeading}</h2>
              <ul className="mt-8 space-y-3">
                {reference.services.map((service) => {
                  const href = hrefForServiceLabel(service);
                  return (
                    <li key={service} className="border-t border-border pt-3 text-lg text-foreground">
                      {href ? (
                        <a href={href} className="transition-colors hover:text-gold">
                          {service}
                        </a>
                      ) : (
                        service
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-8 text-sm text-muted">
                Podrobný popis služieb nájdete na stránke{" "}
                <a href={servicesHref} className="text-foreground underline-offset-4 hover:text-gold hover:underline">
                  Služby
                </a>
                .
              </p>
              {reference.testimonial && !isPlaceholder ? (
                <figure className="mt-14 border-l border-gold pl-6">
                  <blockquote className="text-lead text-pretty">{reference.testimonial.quote}</blockquote>
                  <figcaption className="mt-5 text-sm text-muted">
                    <span className="text-foreground">{reference.testimonial.author}</span>
                    {reference.testimonial.role ? ` — ${reference.testimonial.role}` : null}
                  </figcaption>
                </figure>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      {reference.gallery.length > 0 ? (
        <section aria-labelledby="referencia-galeria-nadpis" className="border-b border-border py-section">
          <Container width="wide">
            <h2 id="referencia-galeria-nadpis" className="font-display text-heading tracking-display">
              Galéria
            </h2>
            <div className="mt-block">
              <ReferenceGalleryGrid images={reference.gallery} caption={galleryCaption} />
            </div>
          </Container>
        </section>
      ) : null}

      <section aria-labelledby="referencia-dopyt-nadpis" className="py-section">
        <Container width="narrow">
          <p className="text-xs font-medium tracking-brand text-silver uppercase">{site.signature}</p>
          <h2
            id="referencia-dopyt-nadpis"
            className="mt-5 font-display text-heading tracking-display text-balance"
          >
            Pripravujete podobné podujatie?
          </h2>
          <p className="mt-6 max-w-xl text-lead text-pretty text-muted">
            Ozvite sa s krátkym popisom eventu. Po doplnení kontaktných údajov zaradíme dopyt na
            ozvučenie, osvetlenie, moderovanie alebo produkciu.
          </p>
          <Button href={inquiryHref} variant="inquiry" className="mt-10">
            {inquiryLabel}
          </Button>
        </Container>
      </section>
    </>
  );
}
