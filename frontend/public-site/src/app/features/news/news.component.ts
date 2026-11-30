import { Component, computed, inject, signal } from '@angular/core';
import { AppButtonComponent } from '../../shared/components/app-button/app-button.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { NewsCardComponent } from './components/news-card/news-card.component';
import { NEWS_HEADER, NEWS_PAGE_SIZE } from './data/news.mock';
import { NewsService } from './services/news.service';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [AppButtonComponent, EmptyStateComponent, NewsCardComponent, PageHeaderComponent],
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss'
})
export class NewsComponent {
  private readonly newsService = inject(NewsService);
  private readonly visibleCount = signal(NEWS_PAGE_SIZE);

  readonly header = NEWS_HEADER;
  readonly featuredArticle = this.newsService.featuredArticle;

  readonly visibleArticles = computed(() =>
    this.newsService.recentArticles().slice(0, this.visibleCount())
  );
  readonly hasMore = computed(
    () => this.newsService.recentArticles().length > this.visibleCount()
  );

  loadMore(): void {
    this.visibleCount.update((count) => count + NEWS_PAGE_SIZE);
  }
}
