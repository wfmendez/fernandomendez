import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import CollabDiagram from './CollabDiagram';
import { ArrowIcon, ExternalIcon, GitHubIcon } from './icons';
import { getCase } from '@/data/cases';
import type { Project } from '@/data/projects';

// A client or product project told as a large "chapter" on the home page.
// The cover is the logbook's screenshot or drawing; without a logbook, the
// change the project made.
export default function ProjectChapter({ project, index }: { project: Project; index: number }) {
  const study = project.caseSlug ? getCase(project.caseSlug) : undefined;
  const change = project.cover?.change;

  // Chapters stick and stack while scrolling, so links land on a fixed point
  // in the same grid cell instead of on the chapter itself.
  return (
    <>
      <span id={project.slug} className="chapter-anchor" style={{ gridRow: index }} />
      <article className="chapter" style={{ gridRow: index, '--n': index } as CSSProperties}>
        <div className={`chapter-cover tone-${project.cover?.tone ?? 'ink'}`}>
          {study?.cover && (
            <figure className="taped">
              <Image
                src={study.cover.src}
                alt={study.cover.alt}
                sizes="(max-width: 860px) 92vw, 640px"
                placeholder="blur"
              />
            </figure>
          )}
          {study?.figure === 'collab-map' && (
            <figure className="taped">
              <CollabDiagram />
            </figure>
          )}
          {change && (
            <p className="type-cover" aria-hidden="true">
              <s>{change.from}</s>
              <strong>{change.to}</strong>
              <span>{change.label}</span>
            </p>
          )}
        </div>

        <div className="chapter-body">
          <p className="chapter-meta">
            <span className="chapter-index">{String(index).padStart(2, '0')}</span>
            <span className="stamp">{project.kind}</span>
            {project.badge && <span className="stamp stamp-new">{project.badge}</span>}
            {project.context}
          </p>
          <h3 className="chapter-title">{project.name}</h3>
          <p className="chapter-summary">{project.summary}</p>

          {project.facts && (
            <dl className="chapter-facts">
              {project.facts.map(f => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <ul className="tag-list" aria-label="Built with">
            {project.tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>

          <div className="chapter-actions">
            {study && (
              <Link href={`/work/${study.slug}`} className="btn btn-primary">
                <span>Read the logbook</span>
                <ArrowIcon />
              </Link>
            )}
            {project.link && (
              <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="link-ext">
                {project.link.label}
                <ExternalIcon />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
                aria-label={`${project.name} on GitHub`}
              >
                <GitHubIcon />
              </a>
            )}
            {project.privateLabel && <span className="private-note">{project.privateLabel}</span>}
          </div>
        </div>
      </article>
    </>
  );
}
