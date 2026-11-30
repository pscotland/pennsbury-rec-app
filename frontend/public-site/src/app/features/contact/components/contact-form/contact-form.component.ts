import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  signal,
  viewChild
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppButtonComponent } from '../../../../shared/components/app-button/app-button.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../../../shared/components/app-select/app-select.component';
import { AppTextareaComponent } from '../../../../shared/components/app-textarea/app-textarea.component';
import { FormFieldComponent } from '../../../../shared/components/form-field/form-field.component';
import {
  CONTACT_ERROR_MESSAGES,
  CONTACT_FIELD_IDS,
  CONTACT_SUBJECT_OPTIONS,
  CONTACT_SUCCESS
} from '../../data/contact.mock';
import type { ContactFieldName } from '../../models/contact.model';
import { ContactService } from '../../services/contact.service';
import { emailFormat, notBlank } from '../../validators/contact.validators';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    AppButtonComponent,
    AppInputComponent,
    AppSelectComponent,
    AppTextareaComponent,
    FormFieldComponent
  ],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss'
})
export class ContactFormComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly contactService = inject(ContactService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  protected readonly ids = CONTACT_FIELD_IDS;
  protected readonly subjectOptions = CONTACT_SUBJECT_OPTIONS;
  protected readonly success = CONTACT_SUCCESS;

  protected readonly submitted = signal(false);
  protected readonly submitting = signal(false);
  protected readonly submitError = signal<string | null>(null);
  private readonly successHeading = viewChild<ElementRef<HTMLElement>>('successHeading');

  protected readonly form = this.fb.group({
    firstName: ['', notBlank],
    lastName: ['', notBlank],
    email: ['', [notBlank, emailFormat]],
    phone: [''],
    subject: ['', Validators.required],
    message: ['', notBlank]
  });

  protected errorFor(name: ContactFieldName): string | null {
    const control = this.form.controls[name];
    const messages = CONTACT_ERROR_MESSAGES[name];

    if (!messages || !control.invalid || !(control.touched || control.dirty)) {
      return null;
    }

    if (control.hasError('required')) {
      return messages.required;
    }
    return control.hasError('email') ? (messages.email ?? null) : null;
  }

  protected isInvalid(name: ContactFieldName): boolean {
    return this.errorFor(name) !== null;
  }

  protected describedBy(name: ContactFieldName): string | null {
    return this.isInvalid(name) ? `${CONTACT_FIELD_IDS[name]}-error` : null;
  }

  protected submit(): void {
    if (this.submitting()) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }

    this.submitting.set(true);
    this.submitError.set(null);

    this.contactService.submitMessage(this.form.getRawValue()).subscribe({
      next: () => {
        this.submitting.set(false);
        this.submitted.set(true);
        afterNextRender(() => this.successHeading()?.nativeElement.focus(), { injector: this.injector });
      },
      error: () => {
        this.submitting.set(false);
        this.submitError.set('Something went wrong while sending your message. Please try again.');
      }
    });
  }

  protected sendAnother(): void {
    this.form.reset();
    this.submitted.set(false);
    afterNextRender(() => this.queryField('firstName')?.focus(), { injector: this.injector });
  }

  private focusFirstInvalidField(): void {
    const firstInvalid = (Object.keys(CONTACT_FIELD_IDS) as ContactFieldName[]).find(
      (name) => this.form.controls[name].invalid
    );
    if (firstInvalid) {
      this.queryField(firstInvalid)?.focus();
    }
  }

  private queryField(name: ContactFieldName): HTMLElement | null {
    return this.host.nativeElement.querySelector<HTMLElement>(`#${CONTACT_FIELD_IDS[name]}`);
  }
}
