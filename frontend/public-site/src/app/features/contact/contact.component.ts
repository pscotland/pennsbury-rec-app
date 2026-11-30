import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ContactDetailsComponent } from './components/contact-details/contact-details.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { CONTACT_HEADER } from './data/contact.mock';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [PageHeaderComponent, ContactDetailsComponent, ContactFormComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  protected readonly header = CONTACT_HEADER;
}
