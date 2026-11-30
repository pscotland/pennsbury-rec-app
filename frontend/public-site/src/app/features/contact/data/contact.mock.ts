import type { PageHeaderContent } from '../../../shared/components/page-header/page-header.component';
import type { SelectOption } from '../../../shared/components/app-select/app-select.component';
import type { ContactFieldName, ContactSuccessContent } from '../models/contact.model';

export const CONTACT_HEADER: PageHeaderContent = {
  heading: 'Contact Us',
  description: 'Our team is happy to help with questions about programs, registration, or anything else.',
  breadcrumbs: [
    { label: 'Home', route: ['/'] },
    { label: 'Contact' }
  ]
};

const SUBJECTS = [
  'Program Registration',
  'Program Information',
  'Volunteer Inquiry',
  'Sponsorship Opportunities',
  'Facility Rental',
  'Financial Assistance',
  'General Question',
  'Other'
] as const;

export const CONTACT_SUBJECT_OPTIONS: SelectOption[] = SUBJECTS.map((subject) => ({
  label: subject,
  value: subject
}));

export const CONTACT_FIELD_IDS: Record<ContactFieldName, string> = {
  firstName: 'contact-first-name',
  lastName: 'contact-last-name',
  email: 'contact-email',
  phone: 'contact-phone',
  subject: 'contact-subject',
  message: 'contact-message'
};

export const CONTACT_ERROR_MESSAGES: Partial<Record<ContactFieldName, { required: string; email?: string }>> = {
  firstName: { required: 'First name is required.' },
  lastName: { required: 'Last name is required.' },
  email: {
    required: 'Email address is required.',
    email: 'Enter a valid email address, such as name@example.com.'
  },
  subject: { required: 'Select a subject.' },
  message: { required: 'Message is required.' }
};

// No backend exists yet, so the confirmation must not claim an email was delivered.
export const CONTACT_SUCCESS: ContactSuccessContent = {
  heading: 'Message Sent!',
  message:
    'Thanks for reaching out. This is a demo submission: email delivery is not connected yet, so your message has not actually been sent.'
};
