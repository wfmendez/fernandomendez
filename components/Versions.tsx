import Image from 'next/image';
import { versions } from '@/data/versions';
import { localize, type Lang } from '@/lib/i18n';

// The designs a site has had, oldest first.
export default function Versions({ lang, slug }: { lang: Lang; slug: string }) {
  const record = localize(lang, versions[slug]);
  if (!record) return null;
  return (
    <section className="wrap versions" aria-labelledby="versions-title">
      <h2 id="versions-title">{record.title}</h2>
      <p>{record.intro}</p>
      <ol>
        {record.items.map(v => (
          <li key={v.title}>
            <Image src={v.image} alt={v.alt} sizes="(max-width: 640px) 40vw, (max-width: 1020px) 50vw, 33vw" />
            <div>
              <span className="date">{v.date}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
