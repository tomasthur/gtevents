import { contactDetails, services, site } from "@/config/site";
import { getSiteUrl } from "@/lib/seo/site-url";

type JsonLdValue = Record<string, unknown> | Record<string, unknown>[];

export function JsonLd({ data }: { data: JsonLdValue }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD is static site copy; values are controlled in config/data layers.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Organization + website graph — only fields that are actually known. */
export function buildOrganizationGraph() {
  const url = getSiteUrl();
  const email = contactDetails.find((item) => item.label === "E-mail")?.value;
  const telephone = contactDetails.find((item) => item.label === "Telefón")?.value;

  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": `${url}/#organization`,
    name: site.name,
    alternateName: site.signature,
    url,
    description: site.description,
    areaServed: {
      "@type": "Country",
      name: "Slovakia",
    },
    knowsLanguage: ["sk"],
  };

  if (email) {
    organization.email = email;
  }
  if (telephone) {
    organization.telephone = telephone;
  }

  const website: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url,
    name: site.name,
    description: site.shortDescription,
    inLanguage: "sk-SK",
    publisher: { "@id": `${url}/#organization` },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website],
  };
}

export function buildServicesPageGraph() {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: `${url}/sluzby`,
    description: site.description,
    areaServed: {
      "@type": "Country",
      name: "Slovakia",
    },
    serviceType: [...services],
    provider: {
      "@type": "Organization",
      name: site.name,
      url,
    },
  };
}

export function buildBreadcrumbList(
  items: readonly { name: string; path: string }[],
) {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${url}/` : `${url}${item.path}`,
    })),
  };
}
