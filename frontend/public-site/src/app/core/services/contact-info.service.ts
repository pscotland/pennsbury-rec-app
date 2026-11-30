import { Injectable, computed, signal } from '@angular/core';
import { CONTACT_INFO } from '../constants/contact-info.constants';
import type { ConfiguredSocialLink, ContactInfo } from '../models/contact-info.model';

@Injectable({ providedIn: 'root' })
export class ContactInfoService {
  private readonly infoState = signal<ContactInfo>(CONTACT_INFO);

  readonly info = this.infoState.asReadonly();
  readonly phone = computed(() => this.infoState().phone);
  readonly email = computed(() => this.infoState().email);
  readonly officeHours = computed(() => this.infoState().officeHours);

  readonly fullAddress = computed(() => {
    const { street, city, state, postalCode } = this.infoState().address;
    return `${street}, ${city}, ${state} ${postalCode}`;
  });

  readonly directionsUrl = computed(
    () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.fullAddress())}`
  );

  readonly phoneHref = computed(() => `tel:${this.phone().replace(/[^\d+]/g, '')}`);
  readonly emailHref = computed(() => `mailto:${this.email()}`);

  readonly officeHoursSummary = computed(() =>
    this.officeHours()
      .filter((entry) => !entry.closed)
      .map((entry) => `${entry.shortDays} ${entry.hours}`)
      .join(' | ')
  );

  readonly socialLinks = computed(() =>
    this.infoState().socialLinks.filter((link): link is ConfiguredSocialLink => !!link.url)
  );
}
