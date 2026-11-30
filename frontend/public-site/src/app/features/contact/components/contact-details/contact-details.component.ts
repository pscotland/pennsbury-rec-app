import { Component, inject } from '@angular/core';
import { SOCIAL_PLATFORM_ICONS } from '../../../../core/constants/contact-info.constants';
import { ContactInfoService } from '../../../../core/services/contact-info.service';
import { InfoCardComponent } from '../../../../shared/components/info-card/info-card.component';
import { MapPlaceholderComponent } from '../../../../shared/components/map-placeholder/map-placeholder.component';

@Component({
  selector: 'app-contact-details',
  standalone: true,
  imports: [InfoCardComponent, MapPlaceholderComponent],
  templateUrl: './contact-details.component.html',
  styleUrl: './contact-details.component.scss'
})
export class ContactDetailsComponent {
  private readonly contactInfo = inject(ContactInfoService);

  protected readonly socialIcons = SOCIAL_PLATFORM_ICONS;

  protected readonly address = this.contactInfo.fullAddress;
  protected readonly directionsUrl = this.contactInfo.directionsUrl;
  protected readonly phone = this.contactInfo.phone;
  protected readonly phoneHref = this.contactInfo.phoneHref;
  protected readonly email = this.contactInfo.email;
  protected readonly emailHref = this.contactInfo.emailHref;
  protected readonly officeHours = this.contactInfo.officeHours;
  protected readonly socialLinks = this.contactInfo.socialLinks;
}
