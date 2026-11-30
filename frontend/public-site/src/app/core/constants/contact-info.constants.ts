import type { ContactInfo, SocialPlatform } from '../models/contact-info.model';

export const SOCIAL_PLATFORM_ICONS: Record<SocialPlatform, string> = {
  facebook: 'pi-facebook',
  twitter: 'pi-twitter',
  instagram: 'pi-instagram',
  youtube: 'pi-youtube',
  linkedin: 'pi-linkedin'
};

// Single source of truth for contact details shown in the footer, home page, and contact page.
export const CONTACT_INFO: ContactInfo = {
  address: {
    street: '400 Oak Avenue',
    city: 'Pennsbury',
    state: 'MD',
    postalCode: '92501'
  },
  phone: '(951) 555-0182',
  email: 'info@pennsburyrec.org',
  officeHours: [
    { days: 'Monday – Friday', shortDays: 'Mon–Fri', hours: '8:00 AM – 6:00 PM' },
    { days: 'Saturday', shortDays: 'Sat', hours: '9:00 AM – 2:00 PM' },
    { days: 'Sunday', shortDays: 'Sun', hours: 'Closed', closed: true }
  ],
  // Links without a url are not rendered. Add verified profile URLs here to show them everywhere.
  socialLinks: [
    { platform: 'facebook', label: 'Facebook', url: null },
    { platform: 'twitter', label: 'Twitter / X', url: null },
    { platform: 'instagram', label: 'Instagram', url: null },
    { platform: 'youtube', label: 'YouTube', url: null }
  ]
};
