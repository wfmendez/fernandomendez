// A project shown on the home page. Featured work gets a large "chapter", the
// rest a card; side projects get a compact row.
export type Project = {
  slug: string;
  name: string;
  kind: 'Client' | 'Product' | 'Volunteer' | 'Side project';
  // Told as a large chapter instead of a card.
  featured?: boolean;
  // Short context line, e.g. who it was for and when.
  context: string;
  summary: string;
  tags: string[];
  facts?: { label: string; value: string }[];
  // Slug of the logbook page under /work, when one exists.
  caseSlug?: string;
  // Optional stamp shown next to the kind, e.g. "New".
  badge?: string;
  // Colour behind a chapter's cover and, when there is no screenshot, the
  // change the project made.
  cover?: {
    tone: 'cobalt' | 'signal' | 'moss' | 'ink';
    change?: { from: string; to: string; label: string };
  };
  link?: { href: string; label: string };
  github?: string;
  privateLabel?: string;
};

export const clientProjects: Project[] = [
  {
    slug: 'collab-map',
    name: 'Collab Map',
    kind: 'Client',
    featured: true,
    context: 'Collab Collective Studio · Miami · 2026',
    summary:
      'A field-sales platform coordinating reps across 5,000+ retail stores. Three Airtable bases and Supabase (PostGIS) meet in one real-time map with a route optimizer (NN → 2-opt → Or-opt → 3-opt), Kalman-smoothed GPS check-ins and in-app navigation.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostGIS', 'Google Maps'],
    facts: [
      { label: 'Stores', value: '5,000+' },
      { label: 'Visit logging', value: '4× faster' },
    ],
    caseSlug: 'collab-map',
    cover: { tone: 'cobalt' },
    privateLabel: 'Private · built at Collab Collective Studio',
  },
  {
    slug: 'trayecto',
    name: 'Trayecto',
    kind: 'Product',
    featured: true,
    context: 'Founder · trayecto.app · since Nov 2025',
    summary:
      'An AI system that helps people in Latin America build an international remote career, told as one journey on an illustrated map: get to know yourself, plan the move, apply. From personality tests to CV, cover letters and interviews. It began as a learning platform.',
    tags: ['Next.js 15', 'TypeScript', 'Prisma', 'Groq', 'NextAuth', 'PWA'],
    facts: [
      { label: 'Commits', value: '482' },
      { label: 'Test files', value: '68' },
      { label: 'Languages', value: 'ES · EN · PT' },
    ],
    caseSlug: 'trayecto',
    cover: { tone: 'moss' },
    link: { href: 'https://trayecto.app', label: 'trayecto.app' },
  },
  {
    slug: 'cocinerhosp',
    name: 'CocinerHosp',
    kind: 'Client',
    featured: true,
    context: 'NexDevp · Hospital catering',
    summary:
      'A mobile-first app for hospital catering across six centers. It works out the day\'s production: a calculation that took 30 minutes now takes two, and it helped cut food waste by 30%.',
    tags: ['PWA', 'Mobile-first'],
    facts: [
      { label: 'Centers', value: '6' },
      { label: 'Daily planning', value: '30 → 2 min' },
      { label: 'Food waste', value: '−30%' },
    ],
    cover: { tone: 'ink', change: { from: '30 min', to: '2 min', label: 'to plan a day of production' } },
    privateLabel: 'Private · built at NexDevp',
  },
  {
    slug: 'sally-dress',
    name: 'Sally Dress',
    kind: 'Client',
    featured: true,
    badge: 'New',
    context: "NexDevp · Women's fashion · Peru · 2026",
    summary:
      'A complete online shop for a women\'s dress brand: stock per size, checkout with Yape, Plin or card, order tracking, a loyalty club, an AI shopping assistant and an admin panel for the owner.',
    tags: ['Next.js 16', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Izipay', 'Claude'],
    facts: [
      { label: 'My merged PRs', value: '86' },
      { label: 'Test files', value: '45' },
      { label: 'Payments', value: 'Yape · Plin · Card' },
    ],
    caseSlug: 'sally-dress',
    cover: { tone: 'signal' },
    link: { href: 'https://sally-dress.com', label: 'sally-dress.com' },
  },
  {
    slug: 'cil',
    name: 'Cíl',
    kind: 'Product',
    context: 'Own product · Android, Windows and web · 2026',
    summary:
      'A study app for the Cambridge B1, B2 and C1 exams that explains why each answer is right, works offline and needs no account.',
    tags: ['Flutter', 'Dart', 'Vercel Functions', 'Groq', 'Anthropic'],
    caseSlug: 'cil',
    link: { href: 'https://cambridge-helper-cumorah.vercel.app', label: 'Open the web app' },
    github: 'https://github.com/wfmendez/cambridge-helper-cumorah',
  },
  {
    slug: 'amarhte',
    name: 'Amarhte',
    kind: 'Client',
    context: 'Wellbeing studio · Madrid · 2026',
    summary:
      'A website in Spanish, English and Portuguese for a wellbeing studio, with booking, a guided breathing exercise and a dosha test.',
    tags: ['Next.js 16', 'TypeScript', 'next-intl', 'Cal.com'],
    caseSlug: 'amarhte',
    link: { href: 'https://amarhte.com', label: 'amarhte.com' },
  },
  {
    slug: 'perez-rojas',
    name: 'Pérez Rojas Abogados',
    kind: 'Client',
    context: 'Criminal law firm · Madrid · 2026',
    summary:
      'A bilingual website for a criminal defense firm: confidential consultation requests, a 24/7 emergency line and a publications section.',
    tags: ['Next.js 16', 'TypeScript', 'next-intl', 'Resend', 'Tailwind CSS'],
    link: { href: 'https://www.perezrojasabogados.com/es', label: 'perezrojasabogados.com' },
  },
  {
    slug: 'nexusdemy',
    name: 'Nexusdemy',
    kind: 'Client',
    context: 'English academy · Online · 2026',
    summary:
      'A website for an English coach: a free first class booked from the page, a 3-minute level check and three levels.',
    tags: ['Next.js 14', 'React', 'Three.js'],
    link: { href: 'https://www.nexusdemy.com', label: 'nexusdemy.com' },
  },
  {
    slug: 'tina-cabrera',
    name: 'Tina Cabrera',
    kind: 'Client',
    context: 'Beauty salon · Madrid · 2026',
    summary:
      'Online booking, a page per specialty for local search, and a panel where the owner edits services, prices and photos.',
    tags: ['Next.js 16', 'TypeScript', 'Supabase'],
    link: { href: 'https://www.tinacbeautysalon.com', label: 'tinacbeautysalon.com' },
  },
  {
    slug: 'kenhion-allen',
    name: 'Kenhion Allen',
    kind: 'Client',
    context: 'Sportswear brand · Maracay, Venezuela · 2026',
    summary:
      'An online shop with a wholesale discount from six pieces that sends each order over WhatsApp with a PDF receipt.',
    tags: ['Next.js 16', 'TypeScript', 'Zod', 'react-pdf', 'Playwright'],
    caseSlug: 'kenhion-allen',
    link: { href: 'https://kenhion-allen.vercel.app', label: 'kenhion-allen.vercel.app' },
    github: 'https://github.com/wfmendez/kenhion-allen',
  },
  {
    slug: 'estaca-caracas',
    name: 'Estaca Caracas',
    kind: 'Volunteer',
    context: 'Church stake · Caracas · 2026',
    summary:
      'An information portal for a church community, with an AI assistant grounded in official Church content and 133 unit tests.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel Functions', 'Groq'],
    caseSlug: 'estaca-caracas',
    link: { href: 'https://www.estacacaracas.com', label: 'estacacaracas.com' },
  },
  {
    slug: 'cumorah-games',
    name: 'Cumorah classroom games',
    kind: 'Product',
    context: 'Cumorah Academy · Czechia · 2026',
    summary:
      'Two mobile games for English classes: the teacher shares a QR code and up to 60 students play live.',
    tags: ['Node.js', 'Socket.IO', 'Three.js', 'QR rooms'],
    link: { href: 'https://cumorah-academy-party.vercel.app', label: 'Play Academy Party' },
    github: 'https://github.com/wfmendez/cumorah-life-campus-challenge',
  },
];

export const featuredProjects = clientProjects.filter(p => p.featured);
export const moreProjects = clientProjects.filter(p => !p.featured);

export const sideProjects: Project[] = [
  {
    slug: 'strata',
    name: 'STRATA',
    kind: 'Side project',
    context: 'SocialFi · 2026',
    summary:
      'A "Twitter for on-chain real estate": Fan-Out-on-Write feeds, Sign-In with Ethereum with replay protection, HMAC sessions and CSP hardening, covered by 29 Vitest tests.',
    tags: ['Next.js 14', 'Prisma', 'viem', 'SIWE'],
    github: 'https://github.com/wfmendez/strata',
  },
  {
    slug: 'contentflow',
    name: 'ContentFlow',
    kind: 'Side project',
    context: 'Open-source AI pipeline · 2026',
    summary:
      'Monitors RSS and Reddit, scores trending topics with Gemini and Llama 3.3, and drafts posts for human review, with per-draft token and cost transparency.',
    tags: ['FastAPI', 'Celery', 'Gemini', 'React'],
    github: 'https://github.com/wfmendez/content-flow',
  },
];

export type ArchiveProject = {
  year: string;
  title: string;
  description: string;
  // The first `highlight` tags are rendered with the accent style.
  tags: string[];
  highlight: number;
  href?: string;
  linkKind?: 'live' | 'github';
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
  },
  {
    year: '2026',
    title: 'Tina Cabrera',
    description:
      'Website for a hair and beauty salon in Tres Olivos, Madrid: online booking, a page per specialty for local search, and an admin panel for services, prices and photos.',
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
    href: 'https://cumorah-academy-party.vercel.app',
    linkKind: 'live',
  },
  {
    year: '2026',
    title: 'Entre Fios e Trilhas',
    description:
      'Website in Portuguese for group trips that mix art (fios) and nature (trilhas), with an interactive 3D scene.',
    tags: ['Next.js 16', 'Tailwind CSS', 'Three.js', 'React Three Fiber'],
    highlight: 2,
    href: 'https://entre-fios-e-trilhas.vercel.app',
    linkKind: 'live',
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
      'A bilingual (ES/EN) website for a Madrid criminal defense firm specialised in economic crime, compliance and EPPO cases: confidential consultation requests, a 24/7 emergency line, publications and an Of Counsel page.',
    tags: ['Next.js 16', 'TypeScript', 'next-intl', 'Resend'],
    highlight: 2,
    href: 'https://www.perezrojasabogados.com/es',
    linkKind: 'live',
  },
  {
    year: '2026',
    title: 'SCE Core',
    description:
      'Contributor and maintainer on an internal PWA for SCE International to create, approve and execute budgets, with real-time expense tracking, in-app and email notifications and document downloads.',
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
  },
  {
    year: '2026',
    title: 'Amarhte',
    description:
      'A trilingual (ES/EN/PT) website for a wellbeing studio in Madrid. It guides visitors to the right support path with a feelings selector, a guided breathing pause and an Ayurvedic dosha test. Visitors pick a treatment and continue on WhatsApp or book through Cal.com, with 301 redirects from the old site.',
    tags: ['Next.js 16', 'TypeScript', 'next-intl', 'Cal.com', 'i18n'],
    highlight: 2,
    href: 'https://amarhte.com',
    linkKind: 'live',
  },
  {
    year: '2026',
    title: 'Kenhion Allen',
    description:
      'Online shop for a sportswear brand in Maracay: catalog with URL filters, colour and size per product, 15% wholesale discount from six pieces, PDF order receipt and checkout over WhatsApp. Built in phases with Vitest, Playwright, axe and Lighthouse CI.',
    tags: ['Next.js 16', 'TypeScript', 'Zod', 'react-pdf', 'Playwright'],
    highlight: 2,
    href: 'https://kenhion-allen.vercel.app',
    linkKind: 'live',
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
    year: '2026',
    title: 'Trayecto',
    description:
      'An AI system for building an international remote career from Latin America. One journey on an illustrated map: personality tests and a free AI compass report, then CV builder, cover letters, application board and remote job search. In Spanish, English and Portuguese.',
    tags: ['Next.js 15', 'TypeScript', 'Prisma', 'Groq', 'PWA'],
    highlight: 2,
    href: 'https://trayecto.app',
    linkKind: 'live',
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
