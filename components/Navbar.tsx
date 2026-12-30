import Link from 'next/link';
import { href, htmlLang, langNames, langs, say, type Lang } from '@/lib/i18n';

// `path` is the English address of the page, to offer the same page in the
// other languages. Every page ends with the contact block, so that link stays
// on the page.
export default function Navbar({ lang, path }: { lang: Lang; path: string }) {
  const t = say(lang);
  return (
    <header className="site-nav wrap">
      <Link href={href(lang, '/')} className="site-name">Fernando Mendez</Link>
      <nav aria-label={t('Main')}>
        <Link href={href(lang, '/#projects')}>{t('Projects')}</Link>
        <Link className="not-phone" href={href(lang, '/#automations')}>{t('Automations')}</Link>
        <Link href={href(lang, '/about')}>{t('About')}</Link>
        <Link href="#contact">{t('Contact')}</Link>
      </nav>
      <ul className="langs" aria-label={t('Language')}>
        {langs.map(l => (
          <li key={l}>
            <a href={href(l, path)} hrefLang={htmlLang[l]} lang={htmlLang[l]} aria-label={`${l.toUpperCase()}, ${langNames[l]}`} aria-current={l === lang ? 'true' : undefined}>{l.toUpperCase()}</a>
          </li>
        ))}
      </ul>
    </header>
  );
}
