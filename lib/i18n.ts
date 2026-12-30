import es from '@/content/es.json';
import pt from '@/content/pt.json';

// English is the source: the pages and the data are written in it. The other
// languages are dictionaries from each English text to its translation, in
// content/. A text without a translation stops the build.
export const langs = ['en', 'es', 'pt'] as const;
export type Lang = (typeof langs)[number];
export type T = (text: string) => string;

export const langNames: Record<Lang, string> = { en: 'English', es: 'Español', pt: 'Português' };
export const htmlLang: Record<Lang, string> = { en: 'en', es: 'es', pt: 'pt-BR' };
export const ogLocale: Record<Lang, string> = { en: 'en_US', es: 'es_LA', pt: 'pt_BR' };

const dictionaries: Partial<Record<Lang, Record<string, string>>> = { es, pt };

const find = (lang: Lang, text: string) => (lang === 'en' ? text : dictionaries[lang]?.[text]);

export const say = (lang: Lang): T => text => {
  const found = find(lang, text);
  if (found !== undefined) return found;
  const problem = `content/${lang}.json has no text for: ${text}`;
  if (process.env.NODE_ENV === 'production') throw new Error(problem);
  console.warn(problem);
  return text;
};

// The address of a page in a language. English has no prefix.
export const href = (lang: Lang, path: string) =>
  lang === 'en' ? path : `/${lang}${path === '/' ? '' : path.replace(/^\/(?=#)/, '')}`;

// Canonical address and the same page in the other languages, for search engines.
export const alternates = (lang: Lang, path: string) => ({
  canonical: href(lang, path),
  languages: {
    ...Object.fromEntries(langs.map(l => [htmlLang[l], href(l, path)])),
    'x-default': path,
  },
});

// Which properties of the data are text. The second list holds names, which
// may stay as they are.
export const TEXTS = ['title', 'text', 'label', 'line', 'what', 'why', 'part', 'kindNote', 'dates', 'date', 'period', 'status', 'next', 'before', 'now', 'caption', 'alt', 'intro', 'description', 'where', 'points', 'org', 'starts', 'does', 'saves'];
export const NAMES = ['name', 'value', 'skills', 'company'];

// A copy of some data with every text in the language of the page.
export function localize<V>(lang: Lang, value: V): V {
  if (lang === 'en') return value;
  const t = say(lang);
  const walk = (node: unknown, key?: string): unknown => {
    if (typeof node === 'string') {
      if (key && TEXTS.includes(key)) return node && t(node);
      return key && NAMES.includes(key) ? find(lang, node) ?? node : node;
    }
    if (Array.isArray(node)) return node.map(n => walk(n, key));
    if (node && typeof node === 'object') {
      if ('blurWidth' in node || 'blurDataURL' in node) return node; // an imported picture
      return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, walk(v, k)]));
    }
    return node;
  };
  return walk(value) as V;
}

// Puts values in the {holes} of a text.
export const fill = (text: string, values: Record<string, string>) => text.replace(/\{(\w+)\}/g, (_, k) => values[k]);
