import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NewsCardComponent } from './news-card.component';
import type { NewsArticle } from '../../models/news.model';

const mockArticle: NewsArticle = {
  id: 'summer-programs',
  date: 'June 1, 2026',
  dateIso: '2026-06-01',
  category: 'Programs',
  title: 'Summer Programs Now Open',
  excerpt: 'Registration for summer programs is now available.',
  img: 'assets/images/news/summer.jpg',
  body: 'Full details about summer programs.'
};

describe('NewsCardComponent', () => {
  let fixture: ComponentFixture<NewsCardComponent>;
  let element: HTMLElement;

  const render = (article: NewsArticle, featured = false) => {
    fixture = TestBed.createComponent(NewsCardComponent);
    fixture.componentRef.setInput('article', article);
    fixture.componentRef.setInput('featured', featured);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsCardComponent],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('should render a standard card linking to the article', () => {
    render(mockArticle);

    expect(element.querySelector('.news-card--featured')).toBeNull();
    expect(element.querySelector('.news-card__title')?.textContent).toContain('Summer Programs Now Open');
    expect(element.querySelector('time')?.getAttribute('datetime')).toBe('2026-06-01');
    expect(element.querySelector('.news-card__read-more')?.getAttribute('href')).toBe('/news/summer-programs');
  });

  it('should render the featured layout with body and Read Full Story link', () => {
    render(mockArticle, true);

    expect(element.querySelector('.news-card--featured')).toBeTruthy();
    expect(element.textContent).toContain('Featured Story');
    expect(element.querySelector('.news-card__body-preview')?.textContent).toContain('Full details');
    expect(element.querySelector('a[href="/news/summer-programs"]')?.textContent).toContain('Read Full Story');
  });

  it('should omit the featured body when the article has none', () => {
    render({ ...mockArticle, body: undefined }, true);

    expect(element.querySelector('.news-card__body-preview')).toBeNull();
  });
});
