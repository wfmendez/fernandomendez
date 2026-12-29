import Link from 'next/link';
import type { Job } from '@/data/experience';
import { projects } from '@/data/projects';
import { href, localize, say, type Lang } from '@/lib/i18n';
import LogoTile from './LogoTile';
import { tone } from './ProjectTile';

// One company with its logo, what I did there and the projects that came out of it.
export default function JobCard({ job, lang }: { job: Job; lang: Lang }) {
  const t = say(lang);
  const made = localize(lang, projects.filter(p => job.projects?.includes(p.slug)));
  return (
    <article className="job">
      <header>
        <LogoTile logo={job.logo} />
        <div>
          <h3>{job.company}</h3>
          <p className="soft">{job.where}</p>
        </div>
      </header>
      <div className="job-in">
        {job.roles.map(role => (
          <div className="role" key={role.title}>
            <h4>{role.title}</h4>
            <p className="soft">{role.period}</p>
            {role.points.length > 1 ? (
              <ul className="points">{role.points.map(point => <li key={point}>{point}</li>)}</ul>
            ) : (
              <p className="point">{role.points[0]}</p>
            )}
          </div>
        ))}
        {made.length > 0 && (
          <div>
            <p className="soft">{t('Projects from this job')}</p>
            <ul className="chips">
              {made.map(p => <li key={p.slug}><Link href={href(lang, `/work/${p.slug}`)} style={tone(p)}>{p.name}</Link></li>)}
            </ul>
          </div>
        )}
        <p className="soft">{job.skills.join(', ')}</p>
      </div>
    </article>
  );
}
