import type { BreadcrumbItem } from '../../../shared/components/breadcrumb/breadcrumb.component';

export type NewsCategory = 'Announcement' | 'Programs' | 'Community' | 'Sports';

export interface NewsArticle {
  id: string;
  date: string;
  dateIso: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  img: string;
  featured?: boolean;
  body?: string;
}

export interface NewsHeaderContent {
  heading: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}
