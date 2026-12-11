import type { Metadata } from "next";

import { defaultOgImage, seoLocale } from "@/config/seo";
import { site } from "@/config/site";
import { getSiteUrl } from "@/lib/seo/site-url";

export type PageOgImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type BuildPageMetadataInput = {
  title: string;
  description: string;
  path: string;
  /** When set, used as the full document title (no `| GT Events` template). */
  absoluteTitle?: string;
  image?: PageOgImage;
  robots?: Metadata["robots"];
  ogType?: "website" | "article" | "profile";
  twitterCard?: "summary" | "summary_large_image";
};

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  image = defaultOgImage,
  robots,
  ogType = "website",
  twitterCard = "summary_large_image",
}: BuildPageMetadataInput): Metadata {
  const canonicalPath = path === "/" ? "/" : path;
  const ogTitle = absoluteTitle ?? `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    robots,
    openGraph: {
      title: ogTitle,
      description,
      url: canonicalPath,
      locale: seoLocale,
      type: ogType,
      siteName: site.name,
      images: [
        {
          url: image.src,
          alt: image.alt,
          width: image.width ?? defaultOgImage.width,
          height: image.height ?? defaultOgImage.height,
        },
      ],
    },
    twitter: {
      card: twitterCard,
      title: ogTitle,
      description,
      images: [image.src],
    },
  };
}

export function rootMetadataBase(): URL {
  return new URL(getSiteUrl());
}
