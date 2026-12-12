import type { ImageMetadata } from 'astro';
import ctfDatePoster from '../assets/events/ctf-date-poster.jpg';
import halloweenPoster from '../assets/events/halloween-party-poster.jpg';
import movieNightPoster from '../assets/events/movie-night-poster.jpg';

export type EventTrack =
  'Creatives' | 'Innovators' | 'Exhibitors' | 'Entrepreneurs' | 'Partners';

export type EventItem = {
  /** URL segment for the detail page: /events/<slug>. */
  slug: string;
  title: string;
  date: string;
  /** ISO 8601 start, for structured data. Keep in sync with `date`. */
  startDate: string;
  time?: string;
  location?: string;
  /** Event organizers when the event was hosted outside Zinduka Hub. */
  organizers?: string[];
  /** Optional: only set when the event clearly belongs to one audience. */
  track?: EventTrack;
  description: string;
  /** Poster artwork. */
  poster: ImageMetadata;
  /** Longer write-up for the detail page. */
  about?: string;
  /** Event highlights. */
  details?: string[];
  /** Practical notes: dress code, entry, what to bring. */
  notes?: { label: string; value: string }[];
  /** Running order. Times are indicative, not a contract. */
  schedule?: { time: string; item: string }[];
} & (
  | { status: 'upcoming'; bookingUrl: string }
  | { status: 'past'; bookingUrl?: string }
);

// ---------------------------------------------------------------------------
// Booking links point at our Zenlipa events platform. Poster artwork lives in
// src/assets/events/.
// ---------------------------------------------------------------------------
export const events: EventItem[] = [
  {
    slug: 'ctf-date',
    title: 'CTF Date',
    date: 'December 5, 2026',
    startDate: '2026-12-05T11:00:00+03:00',
    time: '11:00 AM',
    organizers: [
      'Deluxe',
      'Google Developer Groups on Campus at Chuka University',
    ],
    description:
      'Zinduka Hub was featured at CTF Date, a half-day cybersecurity event from Deluxe and Google Developer Groups on Campus at Chuka University. The beginner-friendly Capture the Flag challenge gave participants a chance to learn from both the red team (attack) and blue team (defense) perspectives.',
    poster: ctfDatePoster,
    status: 'past',
  },
  {
    slug: 'halloween-party',
    title: 'Halloween Party',
    date: 'October 31, 2026',
    startDate: '2026-10-31T09:00:00+03:00',
    time: 'Starts 09:00',
    location: 'Origins Club, opposite Space Q',
    track: 'Creatives',
    description:
      'A Halloween art and fashion expo featuring an art wall, runway shows and a costume showcase at Origins Club. Entry was 250 KES.',
    about:
      'The Halloween edition brought artists, designers and visitors together. Artists displayed their work and spoke with visitors at the art wall, while designers and stylists presented collections and individual looks on the runway. Guests were encouraged to come in character.',
    details: [
      'An art wall where exhibiting artists stand with their work and sell directly to visitors.',
      'Two runway sessions for designers and stylists showing a collection or a single look.',
      'A costume floor, judged late in the night, open to everyone who turns up in character.',
      'A DJ set between runway runs, so the room keeps moving while the floor resets.',
      'Photography throughout, with shots shared to our Instagram afterwards.',
    ],
    schedule: [
      { time: '09:00', item: 'Doors, art wall opens, exhibitors set up' },
      { time: '11:00', item: 'First runway run' },
      { time: '13:00', item: 'Open floor, DJ set, artist conversations' },
      { time: '16:00', item: 'Second runway run' },
      { time: '18:00', item: 'Costume judging and closing' },
    ],
    notes: [
      { label: 'Entry', value: '250 KES per person, booked in advance' },
      {
        label: 'Dress code',
        value: 'Come in character. Costume is encouraged, not required',
      },
      {
        label: 'Exhibiting',
        value:
          'Artists and designers should arrive by 08:00 to set up. Bring your own stands or rails where you can',
      },
      {
        label: 'Payment',
        value:
          'Mobile money on the night for anything bought from an exhibitor',
      },
    ],
    bookingUrl: 'https://zenlipa.co.ke/events/d6kRCv',
    poster: halloweenPoster,
    status: 'past',
  },
  {
    slug: 'movie-night',
    title: 'Movie Night',
    date: 'October 8, 2026',
    startDate: '2026-10-08T18:00:00+03:00',
    time: '6:00 PM to 10:00 PM',
    location: 'SGT1, Science Complex',
    description:
      'An evening screening with popcorn and snacks at the Science Complex. Tickets were 100 KES.',
    about:
      'A low-key evening in the Science Complex lecture theatre, built as a break in the middle of the semester rather than a showcase. We screened a feature on the big projector with the lights down, popcorn and soft drinks included in the ticket, and left time either side for people to actually talk to each other. It is the cheapest thing we run and usually the easiest way for someone new to meet the community before committing to a bigger event.',
    details: [
      'One feature screening on the lecture theatre projector.',
      'Popcorn and a soft drink included in the ticket price.',
      'Open seating, with the front rows left for people who arrive late.',
      'An informal hour afterwards for anyone who wants to stay and talk.',
    ],
    notes: [
      { label: 'Entry', value: '100 KES per person' },
      { label: 'Seating', value: 'Open seating, roughly 120 places' },
      {
        label: 'Bring',
        value: 'A jumper. The theatre gets cold once the lights go down',
      },
    ],
    bookingUrl: 'https://zenlipa.co.ke/events/K1kgTV',
    poster: movieNightPoster,
    status: 'past',
  },
];

export const eventBySlug = (slug: string) =>
  events.find((event) => event.slug === slug);

export const upcomingEvents = events.filter(
  (event) => event.status === 'upcoming',
);
export const pastEvents = events
  .filter((event) => event.status === 'past')
  .sort((a, b) => Date.parse(b.startDate) - Date.parse(a.startDate));
