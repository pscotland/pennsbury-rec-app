import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { ContactInfoService } from '../../../../core/services/contact-info.service';
import type { ConfiguredSocialLink } from '../../../../core/models/contact-info.model';
import { ContactDetailsComponent } from './contact-details.component';

describe('ContactDetailsComponent', () => {
  const setup = async (socialLinks?: ConfiguredSocialLink[]) => {
    const base = new ContactInfoService();
    await TestBed.configureTestingModule({
      imports: [ContactDetailsComponent],
      providers: [
        provideAnimationsAsync(),
        ...(socialLinks
          ? [{ provide: ContactInfoService, useValue: { ...base, socialLinks: signal(socialLinks) } }]
          : [])
      ]
    }).compileComponents();

    const fixture: ComponentFixture<ContactDetailsComponent> = TestBed.createComponent(ContactDetailsComponent);
    fixture.detectChanges();
    return { base, element: fixture.nativeElement as HTMLElement };
  };

  it('should display the configured address, phone and email with working links', async () => {
    const { base, element } = await setup();

    expect(element.textContent).toContain('Visit Us');
    expect(element.textContent).toContain(base.fullAddress());
    expect(element.querySelector(`a[href="${base.phoneHref()}"]`)?.textContent).toContain(base.phone());
    expect(element.querySelector(`a[href="${base.emailHref()}"]`)?.textContent).toContain(base.email());
  });

  it('should list every configured office hours row', async () => {
    const { base, element } = await setup();

    const rows = element.querySelectorAll('.hours-card__row');
    expect(rows.length).toBe(base.officeHours().length);
    expect(element.querySelector('.hours-card__row--closed')?.textContent).toContain('Sunday');
  });

  it('should build Get Directions from the configured address', async () => {
    const { base, element } = await setup();

    const link = element.querySelector<HTMLAnchorElement>('.map__directions')!;
    expect(link.getAttribute('href')).toBe(base.directionsUrl());
    expect(decodeURIComponent(link.getAttribute('href')!)).toContain(base.fullAddress());
  });

  it('should hide Follow Us when no social URLs are configured', async () => {
    const { element } = await setup();

    expect(element.querySelector('.social-card')).toBeNull();
    expect(element.querySelector('a[href="#"]')).toBeNull();
  });

  it('should render labelled social links from configured URLs', async () => {
    const { element } = await setup([
      { platform: 'facebook', label: 'Facebook', url: 'https://example.com/facebook' }
    ]);

    const link = element.querySelector<HTMLAnchorElement>('.social-card a')!;
    expect(link.getAttribute('href')).toBe('https://example.com/facebook');
    expect(link.getAttribute('aria-label')).toContain('Facebook');
  });
});
