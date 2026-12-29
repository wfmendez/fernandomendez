import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { SITE_URL } from '@/data/site';
import { href, htmlLang, langs } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: '/', priority: 1 },
    { path: '/about', priority: 0.8 },
    ...projects.map(p => ({ path: `/work/${p.slug}`, priority: 0.7 })),
  ];
  return pages.flatMap(({ path, ...rest }) => {
    const languages = Object.fromEntries(langs.map(l => [htmlLang[l], SITE_URL + href(l, path)]));
    return langs.map(l => ({ url: SITE_URL + href(l, path), ...rest, alternates: { languages } }));
  });
}
