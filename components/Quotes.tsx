import { ExternalIcon } from './icons';
import { LINKEDIN_URL } from '@/data/site';
import { testimonials } from '@/data/testimonials';

// Client quotes on the home page. Renders nothing until there is one.
export default function Quotes() {
  if (testimonials.length === 0) return null;

  return (
    <section id="quotes" className="section" aria-labelledby="quotes-title">
      <div className="container">
        <header className="section-head">
          <span className="section-label">Clients</span>
          <h2 id="quotes-title" className="section-title">In their words.</h2>
        </header>
        <ul className="quotes">
          {testimonials.map(t => (
            <li key={t.name}>
              <figure className="quote">
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.project}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link-ext quotes-more">
          Recommendations on LinkedIn
          <ExternalIcon />
        </a>
      </div>
    </section>
  );
}
