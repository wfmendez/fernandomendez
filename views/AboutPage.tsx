import type { Metadata } from 'next';
import Link from 'next/link';
import ContactLinks from '@/components/ContactLinks';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navbar from '@/components/Navbar';
import { certifications, education, skills, volunteering } from '@/data/about';
import { timeline } from '@/data/experience';
import { OG_SITE, SITE_URL, personJsonLd, websiteRef } from '@/data/site';
import { alternates, href, localize, ogLocale, say, type Lang } from '@/lib/i18n';
import { shareImage } from './share';

export function aboutMetadata(lang: Lang): Metadata {
  const t = say(lang);
  const title = t(TITLE);
  const description = t(DESCRIPTION);
  return {
    title,
    description,
    alternates: alternates(lang, '/about'),
    openGraph: { ...OG_SITE, locale: ogLocale[lang], type: 'profile', title, description, url: href(lang, '/about'), images: [shareImage(lang, t)] },
    twitter: { card: 'summary_large_image', title, description },
  };
}

const TITLE = 'About Fernando Mendez, AI product engineer';
const DESCRIPTION =
  'Experience, skills, education and volunteer work of Fernando Mendez, an AI product engineer in Caracas, Venezuela, open to remote work and relocation.';

export default function AboutPage({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <>
      <JsonLd
        data={[
          personJsonLd,
          { '@context': 'https://schema.org', '@type': 'AboutPage', name: t(TITLE), url: `${SITE_URL}${href(lang, '/about')}`, description: t(DESCRIPTION), isPartOf: websiteRef },
        ]}
      />
      <Navbar lang={lang} path="/about" />
      <main className="wrap">
        <div className="bio" id="about">
          <h1>{t('I take an idea from the first question to a product people use.')}</h1>
          <div className="bio-in">
            <div>
              <p>
                {t('I’m an AI product engineer, and I’m studying Software Development at BYU-Idaho. I work on the whole product: how it should behave, the frontend, the backend, the database, the AI parts and the deployment.')}
              </p>
              <p>
                {t('I also build automations with n8n, AI agents and APIs, to take repeated work off people’s hands. Most of my work is in Next.js and TypeScript, with PostgreSQL and Supabase behind it. I also work in Flutter and Python.')}
              </p>
              <ContactLinks t={t} />
            </div>
            <dl className="facts">
              <div><dt>{t('Based in')}</dt><dd>Caracas, Venezuela (UTC−4)</dd></div>
              <div><dt>{t('Work')}</dt><dd>{t('Remote, or open to relocation')}</dd></div>
              <div><dt>{t('Languages')}</dt><dd>{t('Spanish (native) and English (B2)')}</dd></div>
              <div><dt>{t('Studying')}</dt><dd>{t('Bachelor’s degree in Software Development, BYU-Idaho')}</dd></div>
            </dl>
          </div>
        </div>

        <section className="block" id="experience">
          <h2>{t('Experience')}</h2>
          <div className="rows">
            {localize(lang, timeline).map(item => (
              <article key={item.period + item.title}>
                <h3>{item.title}</h3>
                <p className="where">{item.company}</p>
                <span className="when">{item.period}</span>
                <p>
                  {item.highlight && <>{item.highlight.before}<Link href={href(lang, '/work/collab-map')}><strong>{item.highlight.strong}</strong></Link></>}
                  {item.description}
                </p>
                <p className="small">{item.skills.join(', ')}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="skills">
          <h2>{t('Skills')}</h2>
          <div className="rows two">
            {localize(lang, skills).map(s => <div key={s.title}><h3>{s.title}</h3><p>{s.description}</p></div>)}
          </div>
        </section>

        <section className="block" id="education">
          <h2>{t('Education')}</h2>
          <div className="rows">
            {localize(lang, education).map(item => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p className="where">{item.org}</p>
                <span className="when">{item.period}</span>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="certifications">
          <h2>{t('Certifications')}</h2>
          <ul className="rows two tight">
            {certifications.map(c => <li key={c.name}>{c.name}, {c.issuer}</li>)}
          </ul>
        </section>

        <section className="block" id="volunteering">
          <h2>{t('Volunteer work')}</h2>
          <div className="rows">
            {localize(lang, volunteering).map(item => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p className="where">{item.org}</p>
                <span className="when">{item.period}</span>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
