
export interface ContactInfoItem {
  id: number;
  title: string;
  description: string;
  value: string;
}

export interface ContactFAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
