import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { NewsComponent } from './news.component';
import { NEWS_ARTICLES, NEWS_PAGE_SIZE } from './data/news.mock';
import { NewsService } from './services/news.service';
import type { NewsArticle } from './models/news.model';

describe('NewsComponent', () => {
  let fixture: ComponentFixture<NewsComponent>;
  let element: HTMLElement;

  const render = async (service?: Partial<NewsService>) => {
    await TestBed.configureTestingModule({
      imports: [NewsComponent],
      providers: [
        provideRouter([]),
        ...(service ? [{ provide: NewsService, useValue: service }] : [])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NewsComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  };

  it('should render the header with Home > News breadcrumb', async () => {
    await render();

    expect(element.querySelector('h1')?.textContent).toContain('Council News');
    expect(element.querySelector('.breadcrumb__link')?.getAttribute('href')).toBe('/');
    expect(element.querySelector('[aria-current="page"]')?.textContent).toContain('News');
  });

  it('should show the featured article and the remaining articles as recent stories', async () => {
    await render();

    const featured = element.querySelector('.news-featured');
    expect(featured?.textContent).toContain('Featured Story');
    expect(featured?.textContent).toContain(NEWS_ARTICLES[0].title);

    const recent = element.querySelectorAll('.news-recent__grid app-news-card');
    expect(recent.length).toBe(NEWS_ARTICLES.length - 1);
    expect(element.querySelector('.news-recent__grid')?.textContent).not.toContain(NEWS_ARTICLES[0].title);
  });

  it('should hide Load More Stories when every article is already visible', async () => {
    await render();

    expect(element.textContent).not.toContain('Load More Stories');
  });

  it('should page through articles with Load More Stories', async () => {
    const articles: NewsArticle[] = Array.from({ length: NEWS_PAGE_SIZE + 3 }, (_, i) => ({
      ...NEWS_ARTICLES[1],
      id: `article-${i}`,
      title: `Article ${i}`
    }));
    await render({
      featuredArticle: signal<NewsArticle | undefined>(NEWS_ARTICLES[0]),
      recentArticles: signal(articles)
    } as unknown as Partial<NewsService>);

    expect(element.querySelectorAll('.news-recent__grid app-news-card').length).toBe(NEWS_PAGE_SIZE);

    const button = element.querySelector<HTMLButtonElement>('.news-recent__more button');
    expect(button?.textContent).toContain('Load More Stories');
    button?.click();
    fixture.detectChanges();

    expect(element.querySelectorAll('.news-recent__grid app-news-card').length).toBe(NEWS_PAGE_SIZE + 3);
    expect(element.querySelector('.news-recent__more')).toBeNull();
  });

  it('should show an empty state when there are no articles', async () => {
    await render({
      featuredArticle: signal<NewsArticle | undefined>(undefined),
      recentArticles: signal<NewsArticle[]>([])
    } as unknown as Partial<NewsService>);

    expect(element.querySelector('app-news-card')).toBeNull();
    expect(element.textContent).toContain('No news yet');
  });
});
