import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Alive from '@/components/Alive';
import BuildLog from '@/components/BuildLog';
import Clip from '@/components/Clip';
import CollabDiagram from '@/components/CollabDiagram';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import Navbar from '@/components/Navbar';
import Scenes from '@/components/Scenes';
import Sequel from '@/components/Sequel';
import Versions from '@/components/Versions';
import { BackIcon, ExternalIcon, GitHubIcon } from '@/components/icons';
import { drawings } from '@/components/ProjectArt';
import { tone } from '@/components/ProjectTile';
import { getCase } from '@/data/cases';
import { alternates, fill, href, localize, ogLocale, say, type Lang } from '@/lib/i18n';
import { pictures } from '@/data/pictures';
import { getProject, kinds, projects, type Note, type Project } from '@/data/projects';
import { scenes } from '@/data/scenes';
import { drawnScenes } from '@/data/scenes-private';
import { OG_IMAGE, OG_SITE, SITE_NAME, SITE_URL } from '@/data/site';
import { shareImage } from './share';

export const projectSlugs = () => projects.map(p => ({ slug: p.slug }));

export function projectMetadata(lang: Lang, slug: string): Metadata {
  const t = say(lang);
  const project = localize(lang, getProject(slug));
  if (!project) return {};
  const path = `/work/${slug}`;
  const title = fill(t('{name}, a project by Fernando Mendez'), { name: project.name });
  const description = `${project.line}. ${t('My part, the numbers, what went well and what went wrong.')}`;
  const cover = localize(lang, pictures[project.slug]?.cover);
  const image = cover
    ? { url: cover.src.src, width: cover.src.width, height: cover.src.height, alt: cover.alt }
    : shareImage(lang, t);
  return {
    title,
    description,
    alternates: alternates(lang, path),
    openGraph: { ...OG_SITE, locale: ogLocale[lang], type: 'article', title, description, url: href(lang, path), images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

const domain = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function Notes({ items }: { items: Note[] }) {
  return (
    <ul>
      {items.map((n, i) => (
        <li key={n.title}>
          <details open={i === 0}>
            <summary><h3>{n.title}</h3></summary>
            <p>{n.text}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}

function Neighbour({ lang, project, label }: { lang: Lang; project: Project; label: string }) {
  return (
    <Link href={href(lang, `/work/${project.slug}`)} style={tone(project)}>
      <span>{label}</span>
      <strong>{project.name}</strong>
    </Link>
  );
}

export default function ProjectPage({ lang, slug }: { lang: Lang; slug: string }) {
  const t = say(lang);
  const at = projects.findIndex(p => p.slug === slug);
  if (at < 0) notFound();
  const all = localize(lang, projects);
  const project = all[at];
  const pics = localize(lang, pictures[slug]);
  const Drawing = drawings[slug];
  const log = localize(lang, getCase(slug));
  const shown = localize(lang, scenes[slug]);
  const shots = shown?.list ?? localize(lang, drawnScenes[slug]);
  const play = { play: t('Play the video'), pause: t('Pause the video') };

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.name,
          description: project.what,
          url: `${SITE_URL}${href(lang, `/work/${slug}`)}`,
          inLanguage: lang,
          image: pics?.cover ? `${SITE_URL}${pics.cover.src.src}` : OG_IMAGE,
          creator: { '@type': 'Person', name: SITE_NAME, url: `${SITE_URL}/` },
        }}
      />
      <Navbar lang={lang} path={`/work/${slug}`} />
      <main style={tone(project)}>
        <header className={shown?.hero || pics?.cover || Drawing ? 'hero' : 'hero solo'}>
          <div className="wrap hero-in">
            <div className="hero-words">
              <Link href={href(lang, `/#${slug}`)} className="back"><BackIcon />{t('All projects')}</Link>
              <h1>{project.name}</h1>
              <p className="sum">{project.line}.</p>
              {(project.url || project.code) && (
                <ul className="contact-links">
                  {project.url && (
                    <li><a href={project.url} target="_blank" rel="noopener noreferrer"><ExternalIcon />{domain(project.url)}</a></li>
                  )}
                  {project.code && (
                    <li><a href={project.code} target="_blank" rel="noopener noreferrer"><GitHubIcon />{t('See the code')}</a></li>
                  )}
                </ul>
              )}
            </div>
            {(shown?.hero || pics?.cover || Drawing) && (
              <div className="hero-art">
                {shown?.hero ? (
                  <Clip clip={shown.hero} labels={play} priority />
                ) : pics?.cover ? (
                  <Image src={pics.cover.src} alt={pics.cover.alt} priority sizes="(max-width: 820px) 100vw, 55vw" />
                ) : Drawing && (
                  <Alive><Drawing t={t} /></Alive>
                )}
              </div>
            )}
          </div>
        </header>

        <div className="wrap about-it">
          <section><h2>{t('What it is')}</h2><p>{project.what}</p></section>
          {project.why && <section><h2>{t('Why it exists')}</h2><p>{project.why}</p></section>}
          <section><h2>{t('My part')}</h2><p>{project.part}</p></section>
        </div>

        <div className="wrap">
          <dl className="facts">
            <div><dt>{t('Kind')}</dt><dd>{project.kindNote ?? t(kinds[project.kind])}</dd></div>
            <div><dt>{t('When')}</dt><dd>{project.dates}</dd></div>
            <div><dt>{t('Today')}</dt><dd>{project.status}</dd></div>
            <div><dt>{t('Built with')}</dt><dd>{project.stack.join(', ')}</dd></div>
          </dl>
        </div>

        {project.numbers.length > 0 && (
          <ul className="wrap numbers">
            {project.numbers.map(n => <li key={n.label}><strong>{n.value}</strong><span>{n.label}</span></li>)}
          </ul>
        )}

        {shots && <Scenes t={t} list={shots} label={t('The product at work')} play={play} />}

        <div className="verdict">
          <section className="well"><h2>{t('What went well')}</h2><Notes items={project.good} /></section>
          <section className="wrong"><h2>{t('What went wrong')}</h2><Notes items={project.bad} /></section>
        </div>

        {project.next && <section className="wrap next-step"><h2>{t('Built, not open yet')}</h2><p>{project.next}</p></section>}

        {project.slug === 'collab-map' && (
          <section className="wrap pictures"><h2>{t('How it works')}</h2><figure><CollabDiagram t={t} /></figure></section>
        )}

        {project.after && <Sequel t={t} after={project.after} picture={pics?.after} clip={slug === 'collab-map' ? localize(lang, scenes.onspot)?.hero : undefined} play={play} />}

        {pics?.more && (
          <section className="wrap pictures" aria-label={t('Pictures')}>
            {pics.more.map(p => (
              <figure key={p.src.src} className={p.src.height > p.src.width ? 'tall' : undefined}>
                <Image src={p.src} alt={p.alt} sizes={pics.more!.length === 1 ? '(max-width: 1560px) 92vw, 1440px' : '(max-width: 640px) 100vw, 75vw'} />
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </section>
        )}

        <Versions lang={lang} slug={slug} />

        {log && <BuildLog t={t} log={log} />}

        <nav className="turn" aria-label={t('More projects')}>
          <Neighbour lang={lang} project={all.at(at - 1)!} label={t('Previous project')} />
          <Neighbour lang={lang} project={all[(at + 1) % all.length]} label={t('Next project')} />
        </nav>
      </main>
      <Footer lang={lang} />
    </>
  );
}
