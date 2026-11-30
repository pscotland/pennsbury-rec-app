import { Component, input, computed } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { SOCIAL_PLATFORM_ICONS } from '../../../core/constants/contact-info.constants';
import type { SocialPlatform } from '../../../core/models/contact-info.model';

export type { SocialPlatform };

@Component({
  selector: 'app-social-icon-button',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './social-icon-button.component.html',
  styleUrl: './social-icon-button.component.scss'
})
export class SocialIconButtonComponent {
  readonly platform = input.required<SocialPlatform>();
  readonly href = input('#');

  protected readonly iconClass = computed(() => `pi ${SOCIAL_PLATFORM_ICONS[this.platform()] ?? 'pi-external-link'}`);
}
