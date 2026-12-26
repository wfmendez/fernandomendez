export const SITE_URL = 'https://www.fernandomendez.online';
export const SITE_NAME = 'Fernando Mendez';
export const SITE_TITLE = 'Fernando Mendez — AI Product Engineer';
export const OG_IMAGE = `${SITE_URL}/assets/og-ride.jpg`;
// A page that sets its own openGraph replaces the layout's, image included.
export const OG_IMAGES = [{ url: OG_IMAGE, width: 1200, height: 630, type: 'image/jpeg', alt: 'Fernando Mendez, AI product engineer in Caracas, Venezuela: a railway crossing a pink lake at sunset' }];

export const EMAIL = 'wuillian.f.mendez@gmail.com';
export const PHONE_DISPLAY = '+58 414 489 6306';
export const WHATSAPP_URL = 'https://wa.me/584144896306';
export const GITHUB_URL = 'https://github.com/wfmendez';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/wf-mendez/';
export const CV_URL = '/Fernando_Mendez_CV.pdf';

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  jobTitle: 'AI Product Engineer',
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  email: `mailto:${EMAIL}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Caracas', addressCountry: 'VE' },
  knowsAbout: [
    'Artificial Intelligence', 'Large Language Models', 'RAG', 'Chatbots', 'AI Agents',
    'Automation', 'Next.js', 'TypeScript', 'React', 'Node.js', 'Python', 'FastAPI', 'Flutter', 'Web3',
  ],
  sameAs: [GITHUB_URL, LINKEDIN_URL],
};

export const websiteRef = {
  '@type': 'WebSite',
  name: SITE_TITLE,
  url: `${SITE_URL}/`,
};

export type NavItem = { href: string; label: string };
