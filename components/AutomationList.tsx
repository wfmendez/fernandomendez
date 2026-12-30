import Link from 'next/link';
import { automations } from '@/data/automations';
import { projects } from '@/data/projects';
import { fill, href, localize, say, type Lang } from '@/lib/i18n';
import Alive from './Alive';
import { automationScenes } from './AutomationScenes';
import { tone } from './ProjectTile';

// Jobs that start by themselves. All of them answer the same three questions,
// so on a wide screen the answers line up.
export default function AutomationList({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <section className="wrap autos" id="automations" aria-labelledby="automations-title">
      <h2 id="automations-title">{t('Automations')}</h2>
      <p>{t('Three tasks I built that start by themselves, each for a website that is live today.')}{' '}
        {t('They follow fixed rules. For my work with AI, see')}{' '}
        <Link href={href(lang, '/work/sally-dress')}>Sally Dress</Link> {t('and')} <Link href={href(lang, '/work/trayecto')}>Trayecto</Link>.</p>
      <ul>
        {localize(lang, automations).map(a => {
          const project = projects.find(p => p.slug === a.slug)!;
          const Scene = automationScenes[a.art];
          return (
            <li key={a.slug} style={tone(project)}>
              <div className="auto-art"><Alive><Scene t={t} /></Alive></div>
              <h3>{a.title}</h3>
              <dl>
                <div><dt>{t('What starts it')}</dt><dd>{a.starts}</dd></div>
                <div><dt>{t('What it does')}</dt><dd>{a.does}</dd></div>
                <div><dt>{t('What it saves')}</dt><dd>{a.saves}</dd></div>
              </dl>
              <p className="chips">
                <Link href={href(lang, `/work/${a.slug}`)}>{fill(t('See {project}'), { project: project.name })}</Link>
                {a.proof && <a href={a.proof.url} target="_blank" rel="noopener noreferrer">{a.proof.label}</a>}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
