import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';
import { AppBadgeComponent } from '../../../../shared/components/app-badge/app-badge.component';
import { BreadcrumbComponent, type BreadcrumbItem } from '../../../../shared/components/breadcrumb/breadcrumb.component';
import { NewsCardComponent } from '../news-card/news-card.component';
import { NewsService } from '../../services/news.service';

@Component({
  selector: 'app-news-detail',
  standalone: true,
  imports: [RouterLink, AppBadgeComponent, BreadcrumbComponent, NewsCardComponent],
  templateUrl: './news-detail.component.html',
  styleUrl: './news-detail.component.scss'
})
export class NewsDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly newsService = inject(NewsService);

  private readonly articleId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id')))
  );

  readonly article = computed(() => {
    const id = this.articleId();
    return id ? this.newsService.getArticleById(id) : undefined;
  });

  readonly relatedArticles = computed(() => {
    const article = this.article();
    return article ? this.newsService.getRelatedArticles(article.id, 3) : [];
  });

  readonly breadcrumbs = computed<BreadcrumbItem[]>(() => {
    const article = this.article();
    return [
      { label: 'Home', route: ['/'] },
      { label: 'News', route: ['/news'] },
      ...(article ? [{ label: article.title }] : [])
    ];
  });
}
