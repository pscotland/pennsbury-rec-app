import { Injectable, computed, signal } from '@angular/core';
import { NEWS_ARTICLES } from '../data/news.mock';
import type { NewsArticle } from '../models/news.model';

@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly articlesState = signal<NewsArticle[]>(NEWS_ARTICLES);

  readonly articles = computed(() => this.articlesState());

  readonly featuredArticle = computed<NewsArticle | undefined>(() => {
    const articles = this.articlesState();
    return articles.find((article) => article.featured) ?? articles[0];
  });

  readonly recentArticles = computed(() => {
    const featuredId = this.featuredArticle()?.id;
    return this.articlesState().filter((article) => article.id !== featuredId);
  });

  getArticleById(id: string): NewsArticle | undefined {
    return this.articlesState().find((article) => article.id === id);
  }

  getRelatedArticles(currentId: string, limit = 3): NewsArticle[] {
    return this.articlesState()
      .filter((article) => article.id !== currentId)
      .slice(0, limit);
  }
}
