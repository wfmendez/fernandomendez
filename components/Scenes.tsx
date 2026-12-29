import type { Scene } from '@/data/scenes';
import type { T } from '@/lib/i18n';
import Alive from './Alive';
import Clip, { type PlayLabels } from './Clip';
import { privateScenes } from './PrivateScenes';

// The product at work, in tiles like the ones of the gallery.
export default function Scenes({ t, list, label, play }: { t: T; list: Scene[]; label: string; play: PlayLabels }) {
  return (
    <section className="wrap scenes" aria-label={label}>
      {list.map(s => {
        const Art = s.art ? privateScenes[s.art] : undefined;
        return (
        <article key={s.title} className={s.clip && s.clip.height > s.clip.width ? 'scene phone' : 'scene'}>
          <div className="scene-words">
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </div>
          {s.clip && <Clip clip={s.clip} labels={play} />}
          {Art && <div className="scene-art"><Alive><Art t={t} /></Alive></div>}
        </article>
        );
      })}
    </section>
  );
}
