import { notFound } from "next/navigation";

import { ModeratorDetail } from "@/components/moderators/moderator-detail";
import { getModeratorBySlug, isModeratorDirectoryEnabled } from "@/data/moderators";

type ModeratorDetailLoaderProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function ModeratorDetailLoader({ params }: ModeratorDetailLoaderProps) {
  if (!isModeratorDirectoryEnabled()) {
    notFound();
  }

  const { slug } = await params;
  const profile = getModeratorBySlug(slug);

  if (!profile) {
    notFound();
  }

  return <ModeratorDetail profile={profile} />;
}
