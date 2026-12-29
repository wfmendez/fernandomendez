import { CV_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE_DISPLAY, WHATSAPP_URL } from '@/data/site';
import { say, type Lang } from '@/lib/i18n';
import { FileIcon, GitHubIcon, LinkedInIcon, WhatsAppIcon } from './icons';

// Contact and footer in one: every page ends with a way to write.
export default function Footer({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <footer className="site-foot" id="contact">
      <div className="wrap">
        <h2>{t('Hiring, or need something built? Write to me.')}</h2>
        <a className="foot-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <ul className="contact-links">
          <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{PHONE_DISPLAY}</a></li>
          <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><LinkedInIcon />LinkedIn</a></li>
          <li><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><GitHubIcon />GitHub</a></li>
          <li><a href={CV_URL} download><FileIcon />{t('Download CV')}</a></li>
        </ul>
        <p className="foot-note">
          Fernando Mendez, Caracas, Venezuela.{' '}
          <a href={`${GITHUB_URL}/fernandomendez`} target="_blank" rel="noopener noreferrer">{t('See the code of this site')}</a>.
        </p>
      </div>
    </footer>
  );
}
