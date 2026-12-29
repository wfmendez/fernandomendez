import { CV_URL, EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/data/site';
import type { T } from '@/lib/i18n';
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons';

// The four ways out of the site, always in the same order.
export default function ContactLinks({ t }: { t: T }) {
  return (
    <ul className="contact-links">
      <li><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><GitHubIcon />GitHub</a></li>
      <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><LinkedInIcon />LinkedIn</a></li>
      <li><a href={CV_URL} download><FileIcon />{t('Download CV')}</a></li>
      <li><a href={`mailto:${EMAIL}`}><MailIcon />{t('Email')}</a></li>
    </ul>
  );
}
