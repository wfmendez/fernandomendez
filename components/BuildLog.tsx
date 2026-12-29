import Image from 'next/image';
import type { CaseStudy, LogEntry } from '@/data/cases';
import type { T } from '@/lib/i18n';
import CodeBlock from './CodeBlock';

// How the project was built, step by step. The parts are the weeks of the log.
export default function BuildLog({ t, log }: { t: T; log: CaseStudy }) {
  const parts: { id: string; label: string; entries: LogEntry[] }[] = [];
  for (const entry of log.entries) {
    const week = log.weeks.find(w => w.id === entry.weekId);
    if (week || !parts.length) parts.push({ id: week?.id ?? 'log', label: week?.label ?? '', entries: [] });
    parts[parts.length - 1].entries.push(entry);
  }

  return (
    <section className="wrap log" aria-labelledby="log-title">
      <h2 id="log-title">{log.heading?.title ?? t('How it was built, day by day')}</h2>
      <p>{log.heading?.intro ?? t('Written from the commit history of the project.')}</p>
      {parts.map((part, i) => (
        <details key={part.id} className="log-part" id={part.id} open={i === 0}>
          <summary><h3>{part.label}</h3><span>{part.entries.length} {t(part.entries.length === 1 ? 'step' : 'steps')}</span></summary>
          <ol>
            {part.entries.map(e => (
              <li key={e.title}>
                {e.date && <span className="date">{e.date}</span>}
                <h4>{e.title}</h4>
                <p>{e.text}</p>
                {e.code && <CodeBlock t={t} code={e.code} />}
                {e.image && (
                  <figure>
                    <Image src={e.image.src} alt={e.image.alt} sizes="(max-width: 820px) 100vw, 760px" />
                    <figcaption>{e.image.caption}</figcaption>
                  </figure>
                )}
              </li>
            ))}
          </ol>
        </details>
      ))}
    </section>
  );
}
