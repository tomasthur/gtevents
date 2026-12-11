import { notFound } from "next/navigation";

import { ReferenceDetail } from "@/components/references/reference-detail";
import { getReferenceBySlug } from "@/data/references";

type ReferenceDetailLoaderProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function ReferenceDetailLoader({ params }: ReferenceDetailLoaderProps) {
  const { slug } = await params;
  const reference = getReferenceBySlug(slug);

  if (!reference) {
    notFound();
  }

  return <ReferenceDetail reference={reference} />;
}
