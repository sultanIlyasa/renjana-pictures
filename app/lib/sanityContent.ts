import type {
  ContactDetails,
  HeroContent,
  LightRingCopy,
  LocalizedContent,
  SiteContent,
  StoryContent,
} from "../data/siteContent";
import { sanityFetch } from "./sanity";

type SanitySiteSettings = {
  hero?: LocalizedContent<HeroContent>;
  lightRing?: LocalizedContent<Partial<LightRingCopy>>;
  story?: LocalizedContent<StoryContent>;
  contactDetails?: Partial<ContactDetails>;
};

const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  hero,
  lightRing,
  story,
  contactDetails
}`;

export async function getSanitySiteContent() {
  const settings = await sanityFetch<SanitySiteSettings>(siteSettingsQuery);

  if (!settings) return undefined;

  return {
    hero: settings?.hero,
    lightRing: settings?.lightRing,
    story: settings?.story,
    contactDetails: settings?.contactDetails,
  } satisfies SiteContent;
}
