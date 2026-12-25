import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import CodeBlock from '@/components/CodeBlock';
import CollabDiagram from '@/components/CollabDiagram';
import HandNote from '@/components/HandNote';
import JsonLd from '@/components/JsonLd';
import LogFilter from '@/components/LogFilter';
import LogbookRail from '@/components/LogbookRail';
import Navbar from '@/components/Navbar';
import { ArrowIcon, ExternalIcon } from '@/components/icons';
import { cases, getCase, type LogKind } from '@/data/cases';
import { OG_IMAGE, SITE_NAME, SITE_URL, type NavItem } from '@/data/site';
import './case.css';

type Params = { params: Promise<{ slug: string }> };

const kindLabel: Record<LogKind, string> = {
  problem: 'Problem',
  launch: 'Launch',
  decision: 'Decision',
  design: 'Design',
  build: 'Build',
  content: 'Content',
  result: 'Result',
};

const navItems: NavItem[] = [
  { href: '/#collab-map', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/archive', label: 'Archive' },
  { href: '/#contact', label: 'Contact' },
];

export function generateStaticParams() {
  return cases.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = getCase((await params).slug);
  if (!study) return {};
  const title = `${study.name} — Project logbook · ${SITE_NAME}`;
  // Share the project's own screenshot, or the site card when there is none.
  const image = study.cover
    ? {
        url: study.cover.src.src,
        width: study.cover.src.width,
        height: study.cover.src.height,
        alt: study.cover.alt,
      }
    : { url: OG_IMAGE, width: 1200, height: 630, alt: title };
  return {
    title,
    description: study.intro,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: 'article',
      title,
      description: study.intro,
      url: `/work/${study.slug}`,
      modifiedTime: study.updated,
      images: [image],
    },
    twitter: { title, description: study.intro, images: [image.url] },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const study = getCase((await params).slug);
  if (!study) notFound();
  const counts: Partial<Record<LogKind, number>> = {};
  study.entries.forEach(e => { counts[e.kind] = (counts[e.kind] ?? 0) + 1; });

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: study.name,
          description: study.intro,
          url: `${SITE_URL}/work/${study.slug}`,
          image: study.cover ? `${SITE_URL}${study.cover.src.src}` : OG_IMAGE,
          dateModified: study.updated,
          creator: { '@type': 'Person', name: SITE_NAME, url: `${SITE_URL}/` },
        }}
      />
      <Navbar items={navItems} ctaHref="/#contact" logoHref="/" />

      <main className="case">
        <header className="case-hero container">
          <div className="case-hero-text">
            <a href="/#collab-map" className="back-link">
              <ArrowIcon />
              <span>All work</span>
            </a>
            <span className="section-label">{study.eyebrow}</span>
            <h1 className="case-title">{study.name}</h1>
            {study.tagline && <p className="case-tagline">&ldquo;{study.tagline}&rdquo;</p>}
            <p className="case-intro">{study.intro}</p>
            <div className="case-links">
              {study.url && (
                <a href={study.url} target="_blank" rel="noopener noreferrer" className="link-ext">
                  {study.url.replace('https://', '')}
                  <ExternalIcon />
                </a>
              )}
              {study.links?.map(l => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-ext">
                  {l.label}
                  <ExternalIcon />
                </a>
              ))}
            </div>
          </div>
          <figure className="taped case-cover">
            {study.cover && (
              <Image src={study.cover.src} alt={study.cover.alt} priority sizes="(max-width: 860px) 92vw, 620px" placeholder="blur" />
            )}
            {study.figure === 'collab-map' && <CollabDiagram />}
          </figure>
        </header>

        <section className="case-sheet container" aria-label="Project facts">
          <dl className="case-facts">
            {study.facts.map(f => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="case-stats">
            {study.stats.map(s => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="logbook container" aria-labelledby="logbook-title">
          <LogbookRail weeks={study.weeks} />

          <div className="log-main">
            <header className="log-head">
              <span className="section-label">Logbook</span>
              <h2 id="logbook-title" className="section-title">
                {study.heading?.title ?? 'How it was built, day by day'}
              </h2>
              <p className="section-intro">
                {study.heading?.intro ?? "Written from the project's commit history. Decisions are marked in red."}
              </p>
              <LogFilter target="log-entries" counts={counts} labels={kindLabel} />
            </header>

            <ol className="log-entries" id="log-entries">
              {study.entries.map((entry, i) => (
                <li
                  key={entry.title}
                  id={entry.weekId}
                  className={`log-entry kind-${entry.kind} reveal-up`}
                  data-delay={Math.min(i, 3) * 60}
                >
                  {entry.date ? (
                    <time className="log-date">{entry.date}</time>
                  ) : (
                    <span className="log-date" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  )}
                  <div className="log-body">
                    <span className="log-kind">{kindLabel[entry.kind]}</span>
                    <h3>{entry.title}</h3>
                    <p>{entry.text}</p>
                    {entry.source && <p className="log-source">{entry.source}</p>}
                    {entry.code && <CodeBlock code={entry.code} />}
                    {entry.image && (
                      <figure className="taped log-figure">
                        <Image src={entry.image.src} alt={entry.image.alt} sizes="(max-width: 860px) 92vw, 560px" placeholder="blur" />
                        <figcaption>{entry.image.caption}</figcaption>
                      </figure>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {study.mobile && (
              <figure className="case-mobile reveal-up">
                <div className="phone">
                  <Image src={study.mobile.src} alt={study.mobile.alt} sizes="240px" placeholder="blur" />
                </div>
                <HandNote point="left">same site, on a phone</HandNote>
              </figure>
            )}

            <div className="case-end">
              <Link href="/archive" className="btn btn-ghost">
                <span>Back to all work</span>
              </Link>
              <a href="/#contact" className="btn btn-primary">
                <span>Start a project</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer brandHref="/" />
    </>
  );
}
