import Image, { type StaticImageData } from 'next/image';
import type { CSSProperties } from 'react';
import type { Project } from '@/data/projects';
import { fill, type T } from '@/lib/i18n';
import Clip, { type ClipFile, type PlayLabels } from './Clip';
import { ExternalIcon } from './icons';

// The product that came out of a project, in its own colours, with what
// changed from one to the other.
export default function Sequel({ t, after, picture, clip, play }: {
  t: T;
  after: NonNullable<Project['after']>;
  picture?: { src: StaticImageData; alt: string; caption: string };
  clip?: ClipFile;
  play: PlayLabels;
}) {
  return (
    <section className="sequel" style={{ '--bg': after.tone[0], '--fg': after.tone[1] } as CSSProperties} aria-labelledby="sequel-title">
      <div className="wrap">
        <div className="sequel-in">
          <div>
            <h2 id="sequel-title">{after.title}</h2>
            <p>{after.text}</p>
            <p>{after.status}</p>
            <ul className="contact-links">
              <li><a href={after.url} target="_blank" rel="noopener noreferrer"><ExternalIcon />{after.url.replace(/^https?:\/\/(www\.)?/, '')}</a></li>
            </ul>
          </div>
          {picture && (
            <figure>
              {clip ? <Clip clip={clip} labels={play} /> : <Image src={picture.src} alt={picture.alt} sizes="(max-width: 820px) 100vw, 45vw" />}
              <figcaption>{picture.caption}</figcaption>
            </figure>
          )}
        </div>
        <table>
          <thead>
            <tr><td /><th scope="col">{after.from}</th><th scope="col">{after.name}</th></tr>
          </thead>
          <tbody>
            {after.changes.map(c => (
              <tr key={c.what}>
                <th scope="row">{c.what}</th>
                <td data-of={after.from}>{c.before}</td>
                <td data-of={after.name}>{c.now}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="sequel-stack">{fill(t('{name} is built with {list}.'), { name: after.name, list: after.stack.join(', ') })}</p>
      </div>
    </section>
  );
}
