export interface ContactFormValue {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type ContactFieldName = keyof ContactFormValue;

export interface ContactSubmissionResult {
  // False until a backend is connected: the message is not actually delivered.
  delivered: boolean;
}

export interface ContactSuccessContent {
  heading: string;
  message: string;
}
