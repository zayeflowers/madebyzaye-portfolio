import type { MetadataRoute } from 'next';

const BASE = 'https://madebyzaye.com';

// Pages meant to be found. AI experiments is left out on purpose: it's
// hidden from the menu, though still reachable by its link.
const ROUTES = [
  '',
  '/work',
  '/about',
  '/now',
  '/contact',
  '/resume',
  '/accessibility',
  '/work/catalyst-social',
  '/work/clarion-call',
  '/work/before-us',
  '/projects/cnn',
  '/projects/geico',
  '/projects/us-bank',
  '/projects/ihg',
  '/interview',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({ url: `${BASE}${route}` }));
}
