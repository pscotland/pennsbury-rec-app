import { IMAGES } from '../../../core/constants/images';
import type { PageHeaderContent } from '../../../shared/components/page-header/page-header.component';
import type { NewsArticle } from '../models/news.model';

export const NEWS_PAGE_SIZE = 6;

export const NEWS_HEADER: PageHeaderContent = {
  heading: 'Council News',
  description: 'Announcements, program updates, and community stories from Pennsbury Recreation Council',
  breadcrumbs: [
    { label: 'Home', route: ['/'] },
    { label: 'News' }
  ]
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'new-turf-field',
    date: 'August 5, 2026',
    dateIso: '2026-08-05',
    category: 'Announcement',
    title: 'New All-Weather Turf Field Coming to Pennsbury Park in 2027',
    excerpt: 'The Council secured $1.2M in county grants to fund a new artificial turf field, expanding year-round programming for over 800 registered athletes.',
    img: IMAGES.newsTurf,
    featured: true,
    body: 'After two years of planning and grant-writing, Pennsbury Recreation Council is thrilled to announce a $1.2 million county infrastructure grant to build a new all-weather artificial turf field at Pennsbury Park. Construction begins in March 2027, with an expected opening for the fall 2027 season.',
  },
  {
    id: 'summer-camp-2026',
    date: 'July 28, 2026',
    dateIso: '2026-07-28',
    category: 'Programs',
    title: 'Summer Camp 2026 Wraps Up Its Most Successful Season Ever',
    excerpt: 'Over 340 campers participated in eight weeks of outdoor adventures, STEM activities, and sports clinics. Read highlights from counselors and families.',
    img: IMAGES.newsCamp,
    body: 'Summer Camp 2026 welcomed 340 campers across eight weeks — a 22% increase over last year. Highlights included a new robotics track, an overnight camping night, and a final-week talent show that had families cheering.',
  },
  {
    id: 'volunteer-spotlight-maria',
    date: 'July 14, 2026',
    dateIso: '2026-07-14',
    category: 'Community',
    title: 'Volunteer of the Month: Coach Maria Delgado',
    excerpt: "After six years coaching youth basketball, Maria's dedication to mentoring young athletes has made her an irreplaceable part of our community.",
    img: IMAGES.newsVolunteer,
    body: 'Coach Maria Delgado has been coaching Youth Basketball since 2020. In six seasons she has mentored over 200 young players, many of whom have gone on to compete at the high school level.',
  },
  {
    id: 'fall-soccer-preview',
    date: 'July 7, 2026',
    dateIso: '2026-07-07',
    category: 'Sports',
    title: 'Fall Soccer Season Preview: What to Expect',
    excerpt: 'With registration numbers at an all-time high, the fall soccer season is shaping up to be the biggest in council history. Here is everything families need to know.',
    img: IMAGES.newsSoccer,
  },
  {
    id: 'swim-lessons-expansion',
    date: 'June 22, 2026',
    dateIso: '2026-06-22',
    category: 'Programs',
    title: 'Swim Lessons Expand to Saturday Mornings',
    excerpt: 'By popular request, swim lessons are now available on Saturday mornings beginning September. Register early — space is limited.',
    img: IMAGES.newsSwim,
  },
];
