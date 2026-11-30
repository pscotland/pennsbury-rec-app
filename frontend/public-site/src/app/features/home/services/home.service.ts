import { Injectable, computed, inject, signal } from '@angular/core';
import { ContactInfoService } from '../../../core/services/contact-info.service';
import {
  HOME_CONTACT_ITEM_DEFS,
  HOME_EVENTS,
  HOME_HERO,
  HOME_SPONSORS,
  HOME_STATS,
  HOME_VOLUNTEER,
  type HomeContactItem
} from '../data/home.mock';

@Injectable({ providedIn: 'root' })
export class HomeService {
  private readonly contactInfo = inject(ContactInfoService);
  private readonly loadingState = signal(false);
  private readonly eventsState = signal(HOME_EVENTS);
  private readonly sponsorsState = signal(HOME_SPONSORS);

  readonly isLoading = this.loadingState.asReadonly();
  readonly upcomingEvents = computed(() => this.eventsState().slice(0, 3));
  readonly sponsors = computed(() => this.sponsorsState());

  readonly hero = HOME_HERO;
  readonly stats = HOME_STATS;
  readonly volunteer = HOME_VOLUNTEER;

  readonly contactItems = computed<HomeContactItem[]>(() => {
    const values = {
      address: this.contactInfo.fullAddress(),
      phone: this.contactInfo.phone(),
      email: this.contactInfo.email(),
      hours: this.contactInfo.officeHoursSummary()
    };

    return HOME_CONTACT_ITEM_DEFS.map(({ key, ...item }) => ({ ...item, value: values[key] }));
  });
  readonly mapAddress = this.contactInfo.fullAddress;
  readonly directionsUrl = this.contactInfo.directionsUrl;
}