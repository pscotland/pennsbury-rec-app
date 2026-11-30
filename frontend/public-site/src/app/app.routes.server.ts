import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROGRAMS } from './features/programs/data/programs.mock';
import { NEWS_ARTICLES } from './features/news/data/news.mock';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'programs/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return PROGRAMS.map((p) => ({ id: p.id }));
    }
  },
  {
    path: 'news/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return NEWS_ARTICLES.map((a) => ({ id: a.id }));
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];

