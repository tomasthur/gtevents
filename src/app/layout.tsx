import type { Metadata, Viewport } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { officialLogo } from "@/config/brand";
import { defaultOgImage, homePageMeta, seoLocale } from "@/config/seo";
import { site } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import { rootMetadataBase } from "@/lib/seo/metadata";
import { cx } from "@/lib/cx";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: rootMetadataBase(),
  title: {
    default: homePageMeta.absoluteTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [{ url: officialLogo.src, type: "image/png", sizes: "any" }],
    apple: [{ url: officialLogo.src, type: "image/png" }],
  },
  keywords: [
    "GT Events",
    "GALLO / THÚR",
    "ozvučenie",
    "osvetlenie",
    "moderovanie",
    "produkcia podujatí",
    "eventová produkcia",
    "Slovensko",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: homePageMeta.absoluteTitle,
    description: homePageMeta.description,
    locale: seoLocale,
    type: "website",
    siteName: site.name,
    images: [
      {
        url: defaultOgImage.src,
        alt: defaultOgImage.alt,
        width: defaultOgImage.width,
        height: defaultOgImage.height,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homePageMeta.absoluteTitle,
    description: homePageMeta.description,
    images: [defaultOgImage.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#16181a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sk"
      data-scroll-behavior="smooth"
      className={cx(fontVariables, "antialiased")}
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
