import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { OG_IMAGES, SITE_NAME, SITE_TITLE, SITE_URL, personJsonLd } from '@/data/site';

// The home page is the ride: one page of its own, with its own styles and
// script, joined by ride/build.mjs before Next.js starts. It shares nothing
// with the layout of the other pages, so it is answered here as it is, with
// the site's metadata added to its head.
export const dynamic = 'force-static';

const description =
  'Fernando Mendez is an AI product engineer in Caracas, Venezuela. Ride one railway through the places his work is for: a live map for field-sales teams, an online shop, a business management app, client sites and his own products.';

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const meta = (key: 'name' | 'property', name: string, content: string) =>
  `<meta ${key}="${name}" content="${escape(content)}">`;

const [image] = OG_IMAGES;
const jsonLd = [
  personJsonLd,
  { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_TITLE, url: `${SITE_URL}/`, description },
];

const head = [
  `<title>${escape(SITE_TITLE)}</title>`,
  meta('name', 'description', description),
  meta('name', 'author', SITE_NAME),
  meta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'),
  meta('name', 'theme-color', '#0b1417'),
  `<link rel="canonical" href="${SITE_URL}/">`,
  '<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">',
  '<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" sizes="180x180" type="image/png">',
  meta('property', 'og:type', 'website'),
  meta('property', 'og:site_name', SITE_NAME),
  meta('property', 'og:locale', 'en_US'),
  meta('property', 'og:title', SITE_TITLE),
  meta('property', 'og:description', description),
  meta('property', 'og:url', `${SITE_URL}/`),
  meta('property', 'og:image', image.url),
  meta('property', 'og:image:width', String(image.width)),
  meta('property', 'og:image:height', String(image.height)),
  meta('property', 'og:image:type', image.type),
  meta('property', 'og:image:alt', image.alt),
  meta('name', 'twitter:card', 'summary_large_image'),
  meta('name', 'twitter:title', SITE_TITLE),
  meta('name', 'twitter:description', description),
  meta('name', 'twitter:image', image.url),
  ...jsonLd.map(data => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`),
].join('\n');

export async function GET() {
  const page = await readFile(path.join(process.cwd(), '.ride/home.html'), 'utf8');
  return new Response(page.replace('<!--{{HEAD}}-->', () => head), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
