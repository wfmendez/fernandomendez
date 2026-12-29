import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { pictures } from '@/data/pictures';
import type { Project } from '@/data/projects';
import { href, say, type Lang } from '@/lib/i18n';
import Alive from './Alive';
import { drawings } from './ProjectArt';

export const tone = (p: Project) => ({ '--bg': p.tone[0], '--fg': p.tone[1] }) as CSSProperties;

type Props = { lang: Lang; project: Project; lead?: boolean; wide?: boolean };

// One project in the gallery: its colours, its name and its real screen.
export default function ProjectTile({ lang, project, lead, wide }: Props) {
  const cover = pictures[project.slug]?.cover;
  const Drawing = drawings[project.slug];
  return (
    <li id={project.slug} className={[lead && 'lead', wide && 'wide'].filter(Boolean).join(' ') || undefined}>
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
                priority={lead}
                sizes={wide ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 100vw, (max-width: 1020px) 50vw, 33vw'}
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
