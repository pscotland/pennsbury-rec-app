import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SOCIAL_PLATFORM_ICONS } from '../../core/constants/contact-info.constants';
import { PUBLIC_PRIMARY_NAV } from '../../core/constants/public-navigation.constants';
import { ContactInfoService } from '../../core/services/contact-info.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  private readonly contactInfo = inject(ContactInfoService);

  protected readonly quickLinks = PUBLIC_PRIMARY_NAV;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly socialIcons = SOCIAL_PLATFORM_ICONS;

  protected readonly address = this.contactInfo.fullAddress;
  protected readonly phone = this.contactInfo.phone;
  protected readonly phoneHref = this.contactInfo.phoneHref;
  protected readonly email = this.contactInfo.email;
  protected readonly emailHref = this.contactInfo.emailHref;
  protected readonly officeHours = this.contactInfo.officeHoursSummary;
  protected readonly socialLinks = this.contactInfo.socialLinks;
}
