import Image from 'next/image';
import Link from 'next/link';
import { pictures } from '@/data/pictures';
import type { Project } from '@/data/projects';
import { href, say, type Lang } from '@/lib/i18n';
import Alive from './Alive';
import { drawings } from './ProjectArt';
import { tone } from './ProjectTile';

// A project that is not one of the featured ones: small picture, name and line.
export default function ProjectCard({ lang, project }: { lang: Lang; project: Project }) {
  const cover = pictures[project.slug]?.cover;
  const Drawing = drawings[project.slug];
  return (
    <li id={project.slug}>
      <Link href={href(lang, `/work/${project.slug}`)} className="card">
        <div className="card-art" style={tone(project)} aria-hidden="true">
          {cover ? (
            <Image src={cover.src} alt="" sizes="(max-width: 640px) 130px, (max-width: 1020px) 33vw, 25vw" />
          ) : Drawing && (
            <Alive><Drawing t={say(lang)} /></Alive>
          )}
        </div>
        <div>
          <h3>{project.name}</h3>
          <p>{project.line}</p>
        </div>
      </Link>
    </li>
  );
}
