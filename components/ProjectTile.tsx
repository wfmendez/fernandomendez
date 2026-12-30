import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { pictures } from '@/data/pictures';
import type { Project } from '@/data/projects';
import { href, say, type Lang } from '@/lib/i18n';
import Alive from './Alive';
import { drawings } from './ProjectArt';

export const tone = (p: Project) => ({ '--bg': p.tone[0], '--fg': p.tone[1] }) as CSSProperties;

type Props = { lang: Lang; project: Project; priority?: boolean };

// A featured project: its colours, its name and its real screen, in large.
export default function ProjectTile({ lang, project, priority }: Props) {
  const cover = pictures[project.slug]?.cover;
  const Drawing = drawings[project.slug];
  return (
    <li id={project.slug}>
      <Link href={href(lang, `/work/${project.slug}`)} className={cover || Drawing ? 'tile' : 'tile words'} style={tone(project)}>
        <div className="tile-words">
          <h3>{project.name}</h3>
          <p>{project.line}</p>
        </div>
        {(cover || Drawing) && (
          <div className={Drawing ? 'tile-art bleed' : 'tile-art'} aria-hidden="true">
            {cover ? (
              <Image
                src={cover.src}
                alt=""
                priority={priority}
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            ) : Drawing && (
              <Alive><Drawing t={say(lang)} /></Alive>
            )}
          </div>
        )}
      </Link>
    </li>
  );
}
