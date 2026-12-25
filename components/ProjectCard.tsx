import Link from 'next/link';
import { ArrowIcon, ExternalIcon, GitHubIcon } from './icons';
import type { Project } from '@/data/projects';

// A client or product project told in one sentence, for the work that does
// not get a chapter of its own.
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <li id={project.slug} className="card">
      <p className="card-meta">
        <span className="stamp">{project.kind}</span>
        {project.context}
      </p>
      <h4 className="card-title">{project.name}</h4>
      <p className="card-summary">{project.summary}</p>
      <div className="card-actions">
        {project.caseSlug && (
          <Link href={`/work/${project.caseSlug}`} className="link-ext" aria-label={`Read the ${project.name} logbook`}>
            Logbook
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
    </li>
  );
}
