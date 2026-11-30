import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import type { ContactFormValue, ContactSubmissionResult } from '../models/contact.model';

@Injectable({ providedIn: 'root' })
export class ContactService {
  // Mock submission: nothing is sent. Replace the body with an HttpClient call once the API exists.
  submitMessage(_message: ContactFormValue): Observable<ContactSubmissionResult> {
    return of({ delivered: false });
  }
}
