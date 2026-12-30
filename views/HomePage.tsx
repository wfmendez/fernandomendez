import type { Metadata } from 'next';
import AutomationList from '@/components/AutomationList';
import ContactLinks from '@/components/ContactLinks';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navbar from '@/components/Navbar';
import ProjectTile from '@/components/ProjectTile';
import { projects } from '@/data/projects';
import { GITHUB_URL, OG_SITE, SITE_TITLE, personJsonLd, websiteRef } from '@/data/site';
import { alternates, href, localize, ogLocale, say, type Lang } from '@/lib/i18n';
import { shareImage } from './share';

export function homeMetadata(lang: Lang): Metadata {
  const t = say(lang);
  const title = t(SITE_TITLE);
  const description = t('Projects by Fernando Mendez, AI product engineer in Caracas, Venezuela: what each one does, what went well and what went wrong.');
  return {
    title,
    description,
    alternates: alternates(lang, '/'),
    openGraph: { ...OG_SITE, locale: ogLocale[lang], type: 'website', title, description, url: href(lang, '/'), images: [shareImage(lang, t)] },
    twitter: { card: 'summary_large_image', title, description },
  };
}

// Rows of two and three projects take turns. The last rows adapt, so the gallery
// never ends with a hole.
function rowSizes(count: number) {
  const sizes: number[] = [];
  let left = count;
  for (let size = 2; left > 0; size = 5 - size) {
    const row = left === 4 ? 2 : left <= 3 ? left : size;
    sizes.push(...Array<number>(row).fill(row));
    left -= row;
  }
  return sizes;
}

export default function HomePage({ lang }: { lang: Lang }) {
  const t = say(lang);
  const sizes = rowSizes(projects.length);
  return (
    <>
      <JsonLd data={[personJsonLd, { '@context': 'https://schema.org', ...websiteRef }]} />
      <Navbar lang={lang} path="/" />
      <main>
        <div className="wrap intro">
          <h1>{t('I’m Fernando Mendez, an AI product engineer. I build the tools a business runs on.')}</h1>
          <Experience t={t} />
          <p>
            {t('Based in Caracas (UTC−4). I work remotely and I’m open to relocation. Open any project below to see what it does, my part in it, what went well and what went wrong.')}{' '}
            {t('After the projects come')} <a href="#automations">{t('three automations')}</a>.
          </p>
          <ContactLinks t={t} />
        </div>

        <section className="projects" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title" className="sr-only">{t('Projects')}</h2>
          <ul className="wrap gallery">
            {localize(lang, projects).map((p, i) => <ProjectTile key={p.slug} lang={lang} project={p} lead={i < 2} wide={sizes[i] < 3} />)}
          </ul>
          <p className="wrap more">
            {t('These are the ones I would show you first.')}{' '}
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">{t('My public code is on GitHub')}</a>.
          </p>
        </section>

        <AutomationList lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
