import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ContactInfoService } from '../../core/services/contact-info.service';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let fixture: ComponentFixture<FooterComponent>;
  let element: HTMLElement;
  let contactInfo: ContactInfoService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    contactInfo = TestBed.inject(ContactInfoService);
    fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show the same contact details as the shared configuration', () => {
    expect(element.textContent).toContain(contactInfo.fullAddress());
    expect(element.querySelector(`a[href="${contactInfo.phoneHref()}"]`)?.textContent).toContain(contactInfo.phone());
    expect(element.querySelector(`a[href="${contactInfo.emailHref()}"]`)?.textContent).toContain(contactInfo.email());
    expect(element.textContent).toContain(contactInfo.officeHoursSummary());
    expect(element.textContent).not.toContain('TODO');
  });

  it('should not render placeholder social links', () => {
    expect(element.querySelector('a[href="#"]')).toBeNull();
  });
});
