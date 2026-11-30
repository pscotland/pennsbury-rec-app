export { IMAGES } from '../constants/images';

// ─── Events ───────────────────────────────────────────────────────────────────
export interface Event {
  id: number
  month: string
  day: string
  title: string
  location: string
  time: string
  description: string
  tag: string
  tagColor: string
}

export const EVENTS: Event[] = [
  {
    id: 1,
    month: 'AUG',
    day: '17',
    title: 'Fall Season Registration Opens',
    location: 'Recreation Center — 400 Oak Ave',
    time: '9:00 AM – 5:00 PM',
    description: 'Register for fall soccer, flag football, and cross-country. Walk-ins welcome.',
    tag: 'Registration',
    tagColor: '#2563EB',
  },
  {
    id: 2,
    month: 'AUG',
    day: '24',
    title: 'Community Fun Run 5K',
    location: 'Pennsbury Park — Main Entrance',
    time: '8:00 AM Start',
    description: 'Lace up and join hundreds of neighbors for our annual community Fun Run. All paces welcome!',
    tag: 'Community',
    tagColor: '#F97316',
  },
  {
    id: 3,
    month: 'SEP',
    day: '07',
    title: 'Volunteer Orientation Night',
    location: 'Council HQ — Room 12',
    time: '6:30 PM – 8:00 PM',
    description: 'Meet our programs team, learn about coaching roles, and sign up for the season.',
    tag: 'Volunteer',
    tagColor: '#16A34A',
  },
  {
    id: 4,
    month: 'SEP',
    day: '14',
    title: 'Opening Day — Fall Soccer',
    location: 'Greenfield Sports Complex',
    time: 'All Day',
    description: 'Kick off the fall season with games across all age divisions. Food, music, and family fun.',
    tag: 'Sports',
    tagColor: '#2563EB',
  },
  {
    id: 5,
    month: 'SEP',
    day: '21',
    title: 'Board of Directors Meeting',
    location: 'Council HQ — Main Chamber',
    time: '7:00 PM',
    description: 'Public session — all community members are welcome to attend and observe.',
    tag: 'Governance',
    tagColor: '#7C3AED',
  },
]

// ─── Board Members ─────────────────────────────────────────────────────────────
export const BOARD_MEMBERS = [
  { name: 'Sandra Hollis', title: 'President', initials: 'SH', color: '#2563EB' },
  { name: 'Raymond Ortiz', title: 'Vice President', initials: 'RO', color: '#16A34A' },
  { name: 'Keiko Tanaka', title: 'Treasurer', initials: 'KT', color: '#F97316' },
  { name: 'David Chen', title: 'Secretary', initials: 'DC', color: '#7C3AED' },
  { name: 'Maria Delgado', title: 'Programs Director', initials: 'MD', color: '#2563EB' },
  { name: 'James Okoye', title: 'Facilities Director', initials: 'JO', color: '#16A34A' },
]

// ─── FAQ ──────────────────────────────────────────────────────────────────────
export const FAQ = [
  {
    q: 'How do I register for a program?',
    a: 'Click "Register" in the top navigation bar, choose your program, and complete the online registration form. Payment is accepted via credit card or check at the Recreation Center office.',
  },
  {
    q: 'What is your refund policy?',
    a: 'Full refunds are available up to 14 days before the program start date. Refunds within 14 days are issued as credit toward future programs. No refunds after the season begins.',
  },
  {
    q: 'How can I become a volunteer coach?',
    a: 'Visit the Volunteer section, complete the interest form, and attend an orientation session. All coaches must pass a background check and complete a short safety training before their first practice.',
  },
  {
    q: 'Are financial assistance programs available?',
    a: 'Yes. The Pennsbury Recreation Scholarship Fund offers partial and full fee waivers for qualifying families. Contact our office to request a confidential application.',
  },
  {
    q: 'Can my child participate if they have never played before?',
    a: 'Absolutely. All our youth programs welcome first-timers. Coaches are trained to work with beginners, and we group players by age and experience wherever possible.',
  },
]

// ─── Sponsors ─────────────────────────────────────────────────────────────────
export const SPONSORS = [
  { name: 'Pennsbury Bank', abbr: 'RB', color: '#2563EB' },
  { name: 'Greenfield Hardware', abbr: 'GH', color: '#16A34A' },
  { name: 'Peak Physical Therapy', abbr: 'PPT', color: '#F97316' },
  { name: 'Oakwood Pediatrics', abbr: 'OP', color: '#2563EB' },
  { name: 'Sunrise Insurance', abbr: 'SI', color: '#16A34A' },
  { name: "Tony's Pizza & Grill", abbr: 'TPG', color: '#F97316' },
  { name: 'Valley Dental Group', abbr: 'VDG', color: '#7C3AED' },
  { name: 'Pennsbury Printing Co.', abbr: 'RPC', color: '#2563EB' },
]
