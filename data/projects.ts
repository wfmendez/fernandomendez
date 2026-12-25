// Projects with a public address, opened from the command palette.
export type LiveProject = { slug: string; name: string; href: string; tags: string[] };

export const liveProjects: LiveProject[] = [
  { slug: 'trayecto', name: 'Trayecto', href: 'https://trayecto.app', tags: ['Next.js 15', 'TypeScript', 'Prisma', 'Groq', 'NextAuth', 'PWA'] },
  { slug: 'sally-dress', name: 'Sally Dress', href: 'https://sally-dress.com', tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Izipay', 'Claude'] },
  { slug: 'sce-core', name: 'SCE Core', href: 'https://scecore.app', tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Resend'] },
  { slug: 'cil', name: 'Cíl', href: 'https://cambridge-helper-cumorah.vercel.app', tags: ['Flutter', 'Dart', 'Vercel Functions', 'Groq', 'Anthropic'] },
  { slug: 'amarhte', name: 'Amarhte', href: 'https://amarhte.com', tags: ['Next.js 16', 'TypeScript', 'next-intl', 'Cal.com'] },
  { slug: 'perez-rojas', name: 'Pérez Rojas Abogados', href: 'https://www.perezrojasabogados.com/es', tags: ['Next.js 16', 'TypeScript', 'next-intl', 'Resend', 'Tailwind CSS'] },
  { slug: 'nexusdemy', name: 'Nexusdemy', href: 'https://www.nexusdemy.com', tags: ['Next.js 14', 'React', 'Three.js'] },
  { slug: 'tina-cabrera', name: 'Tina Cabrera', href: 'https://www.tinacbeautysalon.com', tags: ['Next.js 16', 'TypeScript', 'Supabase'] },
  { slug: 'kenhion-allen', name: 'Kenhion Allen', href: 'https://kenhionallen.com', tags: ['Next.js 16', 'TypeScript', 'Zod', 'react-pdf', 'Playwright'] },
  { slug: 'estaca-caracas', name: 'Estaca Caracas', href: 'https://www.estacacaracas.com', tags: ['HTML', 'CSS', 'JavaScript', 'Vercel Functions', 'Groq'] },
];

// Everything, by year, for the archive page.
export type ArchiveProject = {
  year: string;
  title: string;
  description: string;
  // The first `highlight` tags are rendered with the accent style.
  tags: string[];
  highlight: number;
  href?: string;
  linkKind?: 'live' | 'github';
  // Said in place of the link when there is none. Private unless set.
  noLink?: string;
  // Slug of the logbook page under /work, when one exists.
  caseSlug?: string;
};

export const archiveProjects: ArchiveProject[] = [
  {
    year: '2026',
    title: 'Sally Dress',
    description:
      'A complete online shop for a women\'s dress brand in Peru: stock per size, checkout with Yape, Plin or card, order tracking, a loyalty club, an AI shopping assistant and an admin panel. Built through NexDevp.',
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    highlight: 2,
    href: 'https://sally-dress.com',
    linkKind: 'live',
    caseSlug: 'sally-dress',
  },
  {
    year: '2026',
    title: 'Tina Cabrera',
    description:
      'Website for a hair and beauty salon in Tres Olivos, Madrid: online booking, a page per specialty for local search, and an admin panel for services, prices and photos. Built through NexDevp.',
    tags: ['Next.js 16', 'TypeScript', 'Supabase'],
    highlight: 2,
    href: 'https://www.tinacbeautysalon.com',
    linkKind: 'live',
  },
  {
    year: '2026',
    title: 'Nexusdemy',
    description:
      'Website for an online English academy: a free first class booked from the page, a 3-minute level check, three levels and a world panorama of city skylines.',
    tags: ['Next.js 14', 'React', 'Three.js'],
    highlight: 1,
    href: 'https://www.nexusdemy.com',
    linkKind: 'live',
  },
  {
    year: '2026',
    title: 'Key Admit Prep',
    description:
      'Public website in English, Spanish and French for an admissions-prep service: server-rendered content, international SEO, an interactive Three.js scene and Motion animations, with the groundwork for a CRM.',
    tags: ['Next.js 16', 'TypeScript', 'next-intl', 'Three.js', 'Motion'],
    highlight: 2,
    href: 'https://key-admit.vercel.app',
    linkKind: 'live',
  },
  {
    year: '2026',
    title: 'Cumorah Academy Party',
    description:
      'A classroom party game in English: five Houses, a 3D diorama based on the Cumorah campus map and three arcade mini-games. The teacher runs each round from a shared room that up to 60 students join by QR code.',
    tags: ['Node.js', 'Socket.IO', 'Three.js', 'QR rooms'],
    highlight: 2,
    noLink: 'Offline',
  },
  {
    year: '2026',
    title: 'Entre Fios e Trilhas',
    description:
      'Website in Portuguese for group trips that mix art (fios) and nature (trilhas), with an interactive 3D scene.',
    tags: ['Next.js 16', 'Tailwind CSS', 'Three.js', 'React Three Fiber'],
    highlight: 2,
    noLink: 'Offline',
  },
  {
    year: '2026',
    title: 'Casitas Cozumel',
    description:
      'A private property-management app for rental houses in Cozumel: houses and units, rent and payment tracking, expenses, utility meters and period reports with charts.',
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Three.js'],
    highlight: 2,
  },
  {
    year: '2026',
    title: 'Cumorah Life — Campus Challenge',
    description:
      'A mobile classroom tournament in English with 16 mini-games that follow a student day. Practice alone, or join a live room by QR code: up to 60 students, each stage timed and scored up to 100 points.',
    tags: ['Node.js', 'Socket.IO', 'Three.js', 'QR rooms'],
    highlight: 2,
    href: 'https://github.com/wfmendez/cumorah-life-campus-challenge',
    linkKind: 'github',
  },
  {
    year: '2026',
    title: 'Pérez Rojas Abogados',
    description:
      'A bilingual (ES/EN) website for a Madrid criminal defense firm specialised in economic crime, compliance and EPPO cases: confidential consultation requests, a 24/7 emergency line, publications and an Of Counsel page. Built through NexDevp.',
    tags: ['Next.js 16', 'TypeScript', 'next-intl', 'Resend'],
    highlight: 2,
    href: 'https://www.perezrojasabogados.com/es',
    linkKind: 'live',
  },
  {
    year: '2026',
    title: 'SCE Core',
    description:
      'A business management app for SCE International, in Utah, built at NexDevp: budgets, approvals by role, live margins and real-time expense tracking, with in-app and email notifications and document downloads.',
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Resend'],
    highlight: 2,
    href: 'https://scecore.app',
    linkKind: 'live',
  },
  {
    year: '2026',
    title: 'Cíl',
    description:
      'A study app for the Cambridge B1, B2 and C1 exams on Android, Windows and the web. Explained practice, original mock papers marked part by part, writing tasks with optional AI reviews (Groq, with Anthropic as fallback) and no accounts: everything stays on the device.',
    tags: ['Flutter', 'Dart', 'Vercel Functions', 'Groq', 'Anthropic'],
    highlight: 2,
    href: 'https://cambridge-helper-cumorah.vercel.app',
    linkKind: 'live',
    caseSlug: 'cil',
  },
  {
    year: '2026',
    title: 'Amarhte',
    description:
      'A trilingual (ES/EN/PT) website for a wellbeing studio in Madrid. It guides visitors to the right support path with a feelings selector, a guided breathing pause and an Ayurvedic dosha test. Visitors pick a treatment and continue on WhatsApp or book through Cal.com, with 301 redirects from the old site. Built through NexDevp.',
    tags: ['Next.js 16', 'TypeScript', 'next-intl', 'Cal.com', 'i18n'],
    highlight: 2,
    href: 'https://amarhte.com',
    linkKind: 'live',
    caseSlug: 'amarhte',
  },
  {
    year: '2026',
    title: 'Kenhion Allen',
    description:
      'Online shop for a sportswear brand in Maracay: catalog with URL filters, colour and size per product, 15% wholesale discount from six pieces, PDF order receipt and checkout over WhatsApp. Built in phases with Vitest, Playwright, axe and Lighthouse CI.',
    tags: ['Next.js 16', 'TypeScript', 'Zod', 'react-pdf', 'Playwright'],
    highlight: 2,
    href: 'https://kenhionallen.com',
    linkKind: 'live',
    caseSlug: 'kenhion-allen',
  },
  {
    year: '2026',
    title: 'Estaca Caracas',
    description:
      'Volunteer site for a church stake in Caracas, from conference page to information portal and back to announce the November 2026 conference: an AI assistant on Groq grounded in official content, adaptive contact form, local SEO, CSP and 133 unit tests.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel Functions', 'Groq'],
    highlight: 2,
    href: 'https://www.estacacaracas.com',
    linkKind: 'live',
    caseSlug: 'estaca-caracas',
  },
  {
    year: '2026',
    title: 'Money Flow',
    description:
      'Site for my workshop on AI, personal finance and employment, with two talks: how to stand out in the AI revolution, and financial intelligence in the digital era. Light and dark themes.',
    tags: ['Next.js', 'Framer Motion'],
    highlight: 1,
  },
  {
    year: '2026',
    title: 'Talks',
    description:
      'Hand-drawn slides that draw themselves as you click, for my talks and classes: failure and success, good design, everyday AI agents with a sung opening video, and an English lesson with animated 3D emojis and an activity on the students’ phones.',
    tags: ['React', 'Vite', 'Three.js', 'Tailwind'],
    highlight: 2,
    href: 'https://github.com/wfmendez/public-speaking',
    linkKind: 'github',
  },
  {
    year: '2025',
    title: 'Trayecto',
    description:
      'An AI system for building an international remote career from Latin America. One journey on an illustrated map: personality tests and a free AI compass report, then CV builder, cover letters, application board and remote job search. In Spanish, English and Portuguese.',
    tags: ['Next.js 15', 'TypeScript', 'Prisma', 'Groq', 'PWA'],
    highlight: 2,
    href: 'https://trayecto.app',
    linkKind: 'live',
    caseSlug: 'trayecto',
  },
  {
    year: '2026',
    title: 'ContentFlow',
    description:
      'An open-source SaaS that automates the content cycle: monitors RSS/Reddit, scores trending topics with AI, drafts LinkedIn/blog posts, newsletter review dashboard with full AI cost transparency. End-to-end Playwright tested.',
    tags: ['FastAPI', 'Celery', 'Gemini', 'Llama 3.3', 'React'],
    highlight: 2,
    href: 'https://github.com/wfmendez/content-flow',
    linkKind: 'github',
  },
  {
    year: '2026',
    title: 'Collab Map',
    description:
      'An operations platform coordinating field reps across 5,000+ retail stores. Real-time map dashboard with route optimizer (NN → 2-opt → Or-opt → 3-opt), Kalman-smoothed GPS check-ins, and turn-by-turn navigation. Reps log visits 4× faster.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostGIS', 'Google Maps'],
    highlight: 2,
    caseSlug: 'collab-map',
  },
  {
    year: '2026',
    title: 'STRATA',
    description:
      'A "Twitter for on-chain real estate" where investors post tokenized property deals and earn DeFi yield. Fan-Out-on-Write feeds (materialized timelines), Sign-In with Ethereum with replay protection, HMAC sessions, CSRF middleware, CSP hardening.',
    tags: ['Next.js 14', 'TypeScript', 'Prisma', 'viem', 'SIWE'],
    highlight: 2,
    href: 'https://github.com/wfmendez/strata',
    linkKind: 'github',
  },
  {
    year: '2025',
    title: 'Hey, View my NFTs!',
    description:
      "A dApp on Ethereum mainnet for browsing any wallet's NFT collection. Integrates Wagmi for wallet connection and the Alchemy API for NFT metadata retrieval. Uses React Query to keep state synchronized with the chain.",
    tags: ['React', 'TypeScript', 'Wagmi', 'Ethers.js', 'Alchemy API'],
    highlight: 2,
    href: 'https://github.com/wfmendez/hey-view-my-nfts',
    linkKind: 'github',
  },
  {
    year: '2025',
    title: 'Adorable Turtles',
    description:
      'A full-stack web application focused on real-time data handling. Implemented React component-based architecture, RESTful API on Node.js/Express, MongoDB Atlas database, and Cloudinary for image optimization.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    highlight: 2,
    href: 'https://github.com/wfmendez/adorable-turtles',
    linkKind: 'github',
  },
  {
    year: '2025',
    title: 'DONA-POL',
    description:
      'A donation dApp on the Polygon network bringing transparency to charitable giving. Smart contracts written in Solidity to manage secure donation flows, developed and tested locally with Hardhat before mainnet deployment.',
    tags: ['Solidity', 'Hardhat', 'Polygon Network', 'Smart Contracts'],
    highlight: 2,
    href: 'https://github.com/wfmendez/dona-pol',
    linkKind: 'github',
  },
  {
    year: '—',
    title: 'CocinerHosp',
    description:
      'A mobile-first PWA for hospital catering across six centers. It cut the daily production calculation from 30 minutes to 2 and helped cut food waste by 30%. Built through NexDevp.',
    tags: ['PWA', 'Mobile-first'],
    highlight: 1,
  },
];
