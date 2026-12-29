import type { Metadata } from 'next';
import ContactLinks from '@/components/ContactLinks';
import Footer from '@/components/Footer';
import JobCard from '@/components/JobCard';
import JsonLd from '@/components/JsonLd';
import LogoTile from '@/components/LogoTile';
import Navbar from '@/components/Navbar';
import { certificates, education, skills, volunteering } from '@/data/about';
import { experience, otherWork } from '@/data/experience';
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
              <div><dt>{t('Focus')}</dt><dd>{t('Full-stack AI applications, LLM systems and automation')}</dd></div>
              <div><dt>{t('Main tools')}</dt><dd>TypeScript, Next.js, PostgreSQL, Supabase, Python, FastAPI</dd></div>
              <div><dt>{t('Studying')}</dt><dd>{t('Bachelor’s degree in Software Development, BYU-Idaho')}</dd></div>
            </dl>
          </div>
        </div>

        <section className="block" id="experience">
          <h2>{t('Experience')}</h2>
          <div className="jobs">
            {localize(lang, experience).map(job => <JobCard key={job.company} job={job} lang={lang} />)}
          </div>
        </section>

        <section className="block" id="other-work">
          <h2>{t('Other work')}</h2>
          <div className="jobs two">
            {localize(lang, otherWork).map(job => <JobCard key={job.roles[0].title} job={job} lang={lang} />)}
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
          <div className="jobs two">
            {localize(lang, education).map(item => (
              <article className="job" key={item.title}>
                <header>
                  <LogoTile logo={item.logo} letters="F" />
                  <div>
                    <h3>{item.title}</h3>
                    <p className="soft">{item.org}</p>
                  </div>
                </header>
                <div className="job-in">
                  <p className="soft">{item.period}</p>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="certifications">
          <h2>{t('Certifications')}</h2>
          <div className="jobs three">
            {certificates.map(group => (
              <article className="job" key={group.issuer}>
                <header>
                  <LogoTile logo={group.logo} />
                  <h3>{group.issuer}</h3>
                </header>
                <ul className="job-in names">
                  {group.names.map(c => <li key={c.name}>{'url' in c ? <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a> : c.name}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="block" id="volunteering">
          <h2>{t('Volunteer work')}</h2>
          <div className="rows two">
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
