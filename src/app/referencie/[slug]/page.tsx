import type { Metadata } from "next";
import { Suspense } from "react";

import { ReferenceDetailFallback } from "@/components/references/reference-detail-fallback";
import { ReferenceDetailLoader } from "@/components/references/reference-detail-loader";
import { referencesHref } from "@/config/references-ui";
import {
  getCategoryLabel,
  getReferenceBySlug,
  getReferenceSlugs,
} from "@/data/references";
import { buildPageMetadata } from "@/lib/seo/metadata";

type ReferenceDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

/**
 * Unknown slugs call notFound(). Instant validation treats that throw as a
 * failed segment render, so this route opts out of the check. Known slugs from
 * generateStaticParams remain statically prerendered.
 */
export const instant = false;

export function generateStaticParams() {
  return getReferenceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ReferenceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const reference = getReferenceBySlug(slug);

  if (!reference) {
    return {
      title: "Referencia sa nenašla",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const isPlaceholder = reference.status === "placeholder";
  const path = `${referencesHref}/${reference.slug}`;

  if (isPlaceholder) {
    return buildPageMetadata({
      title: `${reference.title} · ukážka rozloženia`,
      description: `Ukážka rozloženia portfólia GT Events — nie potvrdená realizácia. ${reference.description}`,
      path,
      robots: {
        index: false,
        follow: true,
      },
      image: {
        src: reference.coverImage.src,
        alt: reference.coverImage.alt,
      },
      ogType: "article",
    });
  }

  const title = `${reference.title} · ${getCategoryLabel(reference.category)}`;

  return buildPageMetadata({
    title,
    description: reference.description,
    path,
    image: {
      src: reference.coverImage.src,
      alt: reference.coverImage.alt,
    },
    ogType: "article",
  });
}

export default function ReferenceDetailPage({ params }: ReferenceDetailPageProps) {
  return (
    <Suspense fallback={<ReferenceDetailFallback />}>
      <ReferenceDetailLoader params={params} />
    </Suspense>
  );
}
