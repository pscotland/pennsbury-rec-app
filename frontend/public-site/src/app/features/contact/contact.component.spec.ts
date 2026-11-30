import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  let fixture: ComponentFixture<ContactComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [provideRouter([]), provideAnimationsAsync()]
    }).compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render the header with a Home > Contact breadcrumb', () => {
    expect(element.querySelector('h1')?.textContent).toContain('Contact Us');
    expect(element.querySelector('.breadcrumb__link')?.getAttribute('href')).toBe('/');
    expect(element.querySelector('[aria-current="page"]')?.textContent).toContain('Contact');
  });

  it('should render the contact details and the contact form', () => {
    expect(element.querySelector('app-contact-details')).toBeTruthy();
    expect(element.querySelector('app-contact-form form')).toBeTruthy();
  });
});
