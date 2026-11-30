export type SocialPlatform = 'facebook' | 'twitter' | 'instagram' | 'youtube' | 'linkedin';

export interface ContactAddress {
  street: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface OfficeHoursEntry {
  days: string;
  shortDays: string;
  hours: string;
  closed?: boolean;
}

export interface SocialLinkConfig {
  platform: SocialPlatform;
  label: string;
  url: string | null;
}

export type ConfiguredSocialLink = SocialLinkConfig & { url: string };

export interface ContactInfo {
  address: ContactAddress;
  phone: string;
  email: string;
  officeHours: OfficeHoursEntry[];
  socialLinks: SocialLinkConfig[];
}
