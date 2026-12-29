import anthropic from '@/assets/logos/anthropic.png';
import byuIdaho from '@/assets/logos/byu-idaho.png';
import byuPathway from '@/assets/logos/byu-pathway.png';
import efSet from '@/assets/logos/ef-set.png';
import ztm from '@/assets/logos/zero-to-mastery.png';

export const skills: { title: string; description: string }[] = [
  {
    title: 'AI & LLM Apps',
    description: 'RAG, chatbots, prompt engineering, Llama 3.3, Claude, Gemini, Groq, Vercel AI SDK',
  },
  {
    title: 'Frontend',
    description: 'React, Next.js, React Native (Expo), Flutter, Vite, Tailwind CSS, Three.js, Mapbox, Figma-to-code',
  },
  {
    title: 'Backend & APIs',
    description: 'Node.js, PostgreSQL, Supabase, PostGIS, Prisma, Express, FastAPI, MongoDB',
  },
  {
    title: 'Automation & Integration',
    description: 'n8n, AI agents, REST APIs, Airtable, Celery, webhooks',
  },
  {
    title: 'Languages & Tools',
    description: 'TypeScript, JavaScript, Python, Dart, Vitest, Playwright, GitHub Actions, Git, Docker, Vercel',
  },
  {
    title: 'Web3 & Blockchain',
    description: 'Solidity, Hardhat, Ethers.js, viem, Wagmi',
  },
];

export const education = [
  {
    period: 'Jan 2022 to Dec 2027',
    title: 'Bachelor’s degree in Software Development',
    org: 'Brigham Young University–Idaho, Computer Software Engineering',
    logo: byuIdaho,
    description:
      'Software engineering principles, OOP, algorithms, and full-stack design across frontend, backend, and database management.',
  },
  {
    period: 'Jul 2023 to Present',
    title: 'Zero To Mastery Academy',
    org: 'Continuous learning, 11+ courses',
    logo: ztm,
    description:
      'Self-driven specialization across AI agents (n8n), prompt engineering, React, TypeScript, Solidity & Web3, cybersecurity, and UI/UX design.',
  },
  {
    period: 'Jan 2021 to Dec 2021',
    title: 'PathwayConnect',
    org: 'BYU-Pathway Worldwide',
    logo: byuPathway,
    description:
      'Academic foundations and English proficiency: the way into the BYU-Idaho software degree.',
  },
  {
    period: 'Jan 2019 to Apr 2019',
    title: 'Electronics Repair Technician',
    org: 'FUNVAL Colombia',
    logo: undefined,
    description: 'Intensive 3-month program in hardware and software diagnosis, maintenance, and repair.',
  },
];

// Grouped by who gives them. `url` opens the certificate itself.
export const certificates = [
  {
    issuer: 'Anthropic',
    logo: anthropic,
    names: [
      { name: 'Claude Code 101', url: 'https://verify.skilljar.com/c/ytmujbk9k7gz' },
      { name: 'Claude 101', url: 'https://verify.skilljar.com/c/n89bi24rcoxg' },
    ],
  },
  { issuer: 'EF SET', logo: efSet, names: [{ name: 'EF SET English B2' }] },
  {
    issuer: 'Zero To Mastery',
    logo: ztm,
    names: [
      { name: 'Build AI Agents with n8n' },
      { name: 'Prompt Engineering Bootcamp' },
      { name: 'Web3 Masterclass' },
      { name: 'Complete React Developer' },
      { name: 'TypeScript Bootcamp' },
      { name: 'Cybersecurity for Beginners' },
    ],
  },
] satisfies { issuer: string; logo: typeof ztm; names: { name: string; url?: string }[] }[];

export const volunteering = [
  {
    title: 'Leader of a centre for young adults',
    org: 'The Church of Jesus Christ, Caracas, Venezuela',
    period: 'Sep 2025 to Feb 2026',
    description:
      'Led a community of about 300 young adults, and planned its activities with committees and 12 leaders.',
  },
  {
    title: 'Online Seminary Teacher (English)',
    org: 'The Church of Jesus Christ of Latter-day Saints',
    period: 'Sep 2025 to Jun 2026',
    description:
      'Taught weekly religion classes in English to American teenagers: prepared slides and activities, and led weekly conversations on an online platform.',
  },
  {
    title: 'Volunteer English Instructor',
    org: 'English Connect, The Church of Jesus Christ',
    period: 'Feb 2021 to Sep 2025',
    description:
      'Helped 200+ students of all ages reach English proficiency, with several admitted to English-speaking universities and others securing jobs that required English.',
  },
  {
    title: 'Full-time Volunteer Missionary',
    org: 'The Church of Jesus Christ, Caracas, Venezuela',
    period: 'Jun 2016 to Aug 2018',
    description:
      'Led and trained teams of up to 80 volunteers, with daily goals, planning and outreach.',
  },
  {
    title: 'Administrative & Financial Secretary',
    org: 'The Church of Jesus Christ',
    period: 'Aug 2018 to Jan 2020',
    description:
      'Managed budgets, donations, and records for a 200+ member unit with 100% audit compliance, plus leadership logistics, reporting, and data administration.',
  },
];
