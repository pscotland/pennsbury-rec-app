import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { ContactFormComponent } from './contact-form.component';

describe('ContactFormComponent', () => {
  let fixture: ComponentFixture<ContactFormComponent>;
  let element: HTMLElement;

  const field = (id: string) => element.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${id}`)!;
  const type = (id: string, value: string) => {
    const control = field(id);
    control.value = value;
    control.dispatchEvent(new Event('input'));
  };
  const submit = () => {
    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
  };
  const fillValidForm = () => {
    type('contact-first-name', 'Jane');
    type('contact-last-name', 'Smith');
    type('contact-email', 'jane@example.com');
    type('contact-message', 'Hello there');
    // The subject uses a PrimeNG select, so set the control value directly.
    (fixture.componentInstance as unknown as { form: { controls: { subject: { setValue(v: string): void } } } })
      .form.controls.subject.setValue('General Question');
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactFormComponent],
      providers: [provideAnimationsAsync()]
    }).compileComponents();

    fixture = TestBed.createComponent(ContactFormComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show required errors and not submit an empty form', () => {
    submit();

    const errors = Array.from(element.querySelectorAll('.form-field__error')).map((e) => e.textContent?.trim());
    expect(errors.length).toBe(5);
    expect(errors.some((e) => e?.includes('First name is required'))).toBe(true);
    expect(element.textContent).not.toContain('Message Sent!');
    expect(field('contact-first-name').getAttribute('aria-invalid')).toBe('true');
    expect(field('contact-first-name').getAttribute('aria-describedby')).toBe('contact-first-name-error');
  });

  it('should not require the phone number', () => {
    submit();

    expect(field('contact-phone').getAttribute('aria-invalid')).toBeNull();
    expect(element.querySelector('#contact-phone-error')).toBeNull();
  });

  it('should reject an invalid email address', () => {
    fillValidForm();
    type('contact-email', 'not-an-email');
    submit();

    expect(element.querySelector('#contact-email-error')?.textContent).toContain('valid email');
    expect(element.textContent).not.toContain('Message Sent!');
  });

  it('should reject whitespace-only required fields', () => {
    fillValidForm();
    type('contact-message', '   ');
    submit();

    expect(element.querySelector('#contact-message-error')?.textContent).toContain('Message is required');
  });

  it('should show the mock success state for a valid submission without claiming delivery', () => {
    fillValidForm();
    submit();

    expect(element.querySelector('.contact-success__title')?.textContent).toContain('Message Sent!');
    expect(element.querySelector('.contact-success__text')?.textContent).toContain('not actually been sent');
    expect(element.querySelector('form')).toBeNull();
  });

  it('should reset the form with Send Another Message and allow submitting again', () => {
    fillValidForm();
    submit();

    element.querySelector<HTMLButtonElement>('.contact-success button')!.click();
    fixture.detectChanges();

    expect(element.querySelector('form')).toBeTruthy();
    expect(field('contact-first-name').value).toBe('');
    expect(element.querySelector('.form-field__error')).toBeNull();

    fillValidForm();
    submit();
    expect(element.querySelector('.contact-success__title')).toBeTruthy();
  });
});
