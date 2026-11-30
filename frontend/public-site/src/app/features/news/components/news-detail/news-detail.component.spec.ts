import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { NewsDetailComponent } from './news-detail.component';

describe('NewsDetailComponent', () => {
  let fixture: ComponentFixture<NewsDetailComponent>;
  let element: HTMLElement;

  const setup = async (id: string) => {
    await TestBed.configureTestingModule({
      imports: [NewsDetailComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ id })) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NewsDetailComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  };

  it('should render the article with body and related stories excluding itself', async () => {
    await setup('new-turf-field');

    expect(element.querySelector('h1')?.textContent).toContain('New All-Weather Turf Field');
    expect(element.querySelector('.news-detail__body')).toBeTruthy();
    expect(element.querySelectorAll('app-news-card').length).toBe(3);
    expect(element.querySelector('.news-related a[href="/news/new-turf-field"]')).toBeNull();
  });

  it('should omit the body for articles without one', async () => {
    await setup('fall-soccer-preview');

    expect(element.querySelector('h1')?.textContent).toContain('Fall Soccer Season Preview');
    expect(element.querySelector('.news-detail__body')).toBeNull();
  });

  it('should show a not-found state for an unknown article', async () => {
    await setup('does-not-exist');

    expect(element.querySelector('.news-not-found__title')?.textContent).toContain('Article Not Found');
    expect(element.querySelector('a[href="/news"]')).toBeTruthy();
  });
});
