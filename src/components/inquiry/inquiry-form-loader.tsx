import { InquiryForm } from "@/components/inquiry/inquiry-form";
import {
  inquiryServiceQueryParam,
  isInquiryServiceValue,
  type InquiryServiceValue,
} from "@/config/inquiry";
import {
  buildModeratorInquiryDefaults,
  moderatorInquiryQueryParam,
} from "@/config/moderators-ui";
import { getListedModerators, getModeratorForInquiry } from "@/data/moderators";
import { getInquiryDeliveryStatus } from "@/lib/inquiry/delivery";
import type { InquiryFormDefaults } from "@/lib/inquiry/types";

type InquiryFormLoaderProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function readParam(
  searchParams: Record<string, string | string[] | undefined>,
  key: string,
): string | null {
  const raw = searchParams[key];
  if (typeof raw === "string" && raw.trim()) {
    return raw.trim();
  }
  if (Array.isArray(raw) && typeof raw[0] === "string" && raw[0].trim()) {
    return raw[0].trim();
  }
  return null;
}

function moderatorOptionsFromDirectory() {
  return getListedModerators().map((profile) => ({
    slug: profile.slug,
    fullName: profile.fullName,
  }));
}

export async function InquiryFormLoader({ searchParams }: InquiryFormLoaderProps) {
  const delivery = getInquiryDeliveryStatus();
  const params = await searchParams;
  const slug = readParam(params, moderatorInquiryQueryParam);
  const serviceParam = readParam(params, inquiryServiceQueryParam);
  const profile = slug ? getModeratorForInquiry(slug) : undefined;
  const prefilledService: InquiryServiceValue | null =
    serviceParam && isInquiryServiceValue(serviceParam) ? serviceParam : null;

  const moderatorOptions = moderatorOptionsFromDirectory();
  // Keep a prefilled unlisted moderator visible in the select even if not in the directory list.
  const options =
    profile && !moderatorOptions.some((option) => option.slug === profile.slug)
      ? [...moderatorOptions, { slug: profile.slug, fullName: profile.fullName }]
      : moderatorOptions;

  let defaults: InquiryFormDefaults;

  if (profile) {
    const fromModerator = buildModeratorInquiryDefaults(profile);
    const services = new Set<InquiryServiceValue>(fromModerator.services);
    if (prefilledService) {
      services.add(prefilledService);
    }
    defaults = {
      ...fromModerator,
      services: [...services],
      moderatorOptions: options,
    };
  } else {
    defaults = {
      presenterSlug: null,
      presenterDisplayName: null,
      services: prefilledService ? [prefilledService] : [],
      details: "",
      moderatorOptions: options,
    };
  }

  return (
    <InquiryForm
      deliveryConfigured={delivery.configured}
      deliveryProvider={delivery.provider}
      defaults={defaults}
    />
  );
}
