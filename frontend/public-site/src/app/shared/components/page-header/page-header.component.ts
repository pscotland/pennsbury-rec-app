import { Component, input } from '@angular/core';
import { BreadcrumbComponent, type BreadcrumbItem } from '../breadcrumb/breadcrumb.component';

export interface PageHeaderContent {
  heading: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [BreadcrumbComponent],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.scss'
})
export class PageHeaderComponent {
  readonly heading = input.required<string>();
  readonly description = input<string | null>(null);
  readonly breadcrumbs = input<BreadcrumbItem[]>([]);
}
