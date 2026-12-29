import { SITE_URL } from '@/data/site';
import type { Lang, T } from '@/lib/i18n';

// The picture shown when a page is shared. It carries the headline, so there is
// one for each language.
export const shareImage = (lang: Lang, t: T) => ({
  url: `${SITE_URL}/assets/og-projects${lang === 'en' ? '' : `-${lang}`}.jpg`,
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: t('Fernando Mendez, AI product engineer, and some of the projects in this portfolio'),
});
