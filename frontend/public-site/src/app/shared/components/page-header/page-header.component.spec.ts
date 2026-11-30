import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageHeaderComponent } from './page-header.component';

describe('PageHeaderComponent', () => {
  let fixture: ComponentFixture<PageHeaderComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageHeaderComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(PageHeaderComponent);
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render heading, description and breadcrumbs', () => {
    fixture.componentRef.setInput('heading', 'Contact Us');
    fixture.componentRef.setInput('description', 'We are happy to help.');
    fixture.componentRef.setInput('breadcrumbs', [{ label: 'Home', route: ['/'] }, { label: 'Contact' }]);
    fixture.detectChanges();

    expect(element.querySelector('h1')?.textContent).toContain('Contact Us');
    expect(element.querySelector('.page-header__description')?.textContent).toContain('happy to help');
    expect(element.querySelector('.breadcrumb__link')?.getAttribute('href')).toBe('/');
    expect(element.querySelector('[aria-current="page"]')?.textContent).toContain('Contact');
  });

  it('should omit optional description and breadcrumbs', () => {
    fixture.componentRef.setInput('heading', 'Just a title');
    fixture.detectChanges();

    expect(element.querySelector('.page-header__description')).toBeNull();
    expect(element.querySelector('app-breadcrumb')).toBeNull();
  });
});
