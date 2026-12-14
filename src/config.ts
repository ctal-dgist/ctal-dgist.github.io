import { z } from 'astro/zod';
import labData from './content/lab.json';

const text = z.string().trim().min(1);
const url = z.url({ protocol: /^https?$/ });
export const lab = z.strictObject({
  name: text,
  institution: text,
  institutionUrl: url,
  location: text,
  description: text,
  email: z.email(),
  address: text,
  map: url,
  inquiries: text,
  materials: z.array(text),
}).parse(labData);

export const pages = {
  Home: '/',
  Research: '/about.html',
  Publications: '/publication.html',
  People: '/people.html',
  Contact: '/contact.html',
} as const;

export const roles = {
  professor: 'Professor',
  phd: 'Ph.D. Students',
  integrated: 'Integrated M.S.–Ph.D. Students',
  ms: 'M.S. Students',
  intern: 'Research Interns',
} as const;

export const paperTypes = {
  'international-conference': 'International Conference',
  'international-journal': 'International Journal',
  'domestic-journal': 'Domestic',
  'domestic-conference': 'Domestic',
} as const;
