import { TestBed } from '@angular/core/testing';
import { ContactInfoService } from './contact-info.service';

describe('ContactInfoService', () => {
  let service: ContactInfoService;

  beforeEach(() => {
    service = TestBed.inject(ContactInfoService);
  });

  it('should format the full address and a directions URL from it', () => {
    expect(service.fullAddress()).toBe('400 Oak Avenue, Pennsbury, MD 92501');
    expect(service.directionsUrl()).toBe(
      'https://www.google.com/maps/search/?api=1&query=400%20Oak%20Avenue%2C%20Pennsbury%2C%20MD%2092501'
    );
  });

  it('should derive tel and mailto links', () => {
    expect(service.phoneHref()).toBe('tel:9515550182');
    expect(service.emailHref()).toBe('mailto:info@pennsburyrec.org');
  });

  it('should summarize only open days for office hours', () => {
    expect(service.officeHoursSummary()).toBe('Mon–Fri 8:00 AM – 6:00 PM | Sat 9:00 AM – 2:00 PM');
  });

  it('should expose only social links that have a configured URL', () => {
    expect(service.socialLinks().every((link) => !!link.url)).toBe(true);
  });
});
