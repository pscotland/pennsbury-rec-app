import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppBadgeComponent } from '../../../../shared/components/app-badge/app-badge.component';
import { AppButtonComponent } from '../../../../shared/components/app-button/app-button.component';
import type { NewsArticle } from '../../models/news.model';

@Component({
  selector: 'app-news-card',
  standalone: true,
  imports: [RouterLink, AppBadgeComponent, AppButtonComponent],
  templateUrl: './news-card.component.html',
  styleUrl: './news-card.component.scss'
})
export class NewsCardComponent {
  readonly article = input.required<NewsArticle>();
  readonly featured = input(false);
}
