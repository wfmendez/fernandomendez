import type { StaticImageData } from 'next/image';
import appAbundance from '@/assets/logos/app-abundance.png';
import collab from '@/assets/logos/collab-collective.png';
import cumorah from '@/assets/logos/cumorah-academy.png';
import desligo from '@/assets/logos/desligo.png';
import devAccelerator from '@/assets/logos/devaccelerator.png';
import ferreNewlink from '@/assets/logos/ferre-newlink.png';
import hutrit from '@/assets/logos/hutrit.png';
import nexdevp from '@/assets/logos/nexdevp.png';
import trayecto from '@/assets/logos/trayecto.png';

// Career on the About page, with the same titles and dates as on LinkedIn.
export type Role = {
  title: string;
  period: string;
  points: string[]; // what was done, shown as a list
};

export type Job = {
  company: string;
  where: string;
  logo?: StaticImageData; // without one, the tile shows my initials
  roles: Role[];
  projects?: string[]; // slugs from data/projects.ts
  skills: string[];
};

export const experience: Job[] = [
  {
    company: 'Collab Collective Studio',
    where: 'Miami, Florida, remote',
    logo: collab,
    roles: [
      {
        title: 'Full-Stack Product Engineer & Automation Systems Manager',
        period: 'Oct 2025 to Present',
        points: [
          'Designed and shipped Collab Map, a field-sales platform for more than 5,000 stores, with a live dashboard for managers and a phone-first app for reps.',
          'Built check-ins with GPS, route planning, access by role and automatic geocoding on top of the brands’ data in Airtable.',
          'Set up automations with n8n, APIs and AI that take repeated work off the team.',
          'Run and connect Wix, Shopify, Airtable, GoHighLevel and Odoo, and build websites and online shops.',
          'Now building Spotters, the phone app that came out of the map.',
        ],
      },
    ],
    projects: ['collab-map'],
    skills: ['Next.js', 'TypeScript', 'Supabase', 'PostGIS', 'n8n', 'Shopify'],
  },
  {
    company: 'NexDevp',
    where: 'Bogotá, Colombia, remote',
    logo: nexdevp,
    roles: [
      {
        title: 'Co-Founder & AI Automation Architect',
        period: 'Jan 2023 to Present',
        points: [
          'Co-founded a studio that builds custom software, AI agents and automations for businesses.',
          'Led the technical architecture of several of its products: web apps, mobile apps and internal tools.',
          'Work directly with clients to find what slows them down, then build the solution and improve it in short steps.',
        ],
      },
    ],
    projects: ['sally-dress', 'sce-core', 'tina-cabrera', 'amarhte', 'perez-rojas', 'astromed', 'casitas-cozumel', 'entre-fios-e-trilhas', 'kenhion-allen'],
    skills: ['Next.js', 'Node.js', 'Flutter', 'PostgreSQL', 'AI Agents', 'n8n'],
  },
  {
    company: 'Trayecto',
    where: 'Caracas, Venezuela, hybrid',
    logo: trayecto,
    roles: [
      {
        title: 'Founder & Career and Business Advisor',
        period: 'Nov 2025 to Present',
        points: [
          'Built Trayecto, a platform with AI tools for career and business development.',
          'Created a guided program with two tracks: career development and building a business.',
          'Advise professionals and business owners one to one, from the first idea to a brand and a live website.',
        ],
      },
    ],
    projects: ['trayecto'],
    skills: ['Next.js', 'TypeScript', 'Supabase', 'Vercel AI SDK'],
  },
  {
    company: 'Desligo',
    where: 'Caracas, Venezuela, remote',
    logo: desligo,
    roles: [
      {
        title: 'Founder',
        period: 'Dec 2026 to Present',
        points: [
          'Created Desligo, an app that blocks pornography on Windows computers and Android phones and offers a one-minute pause in difficult moments.',
          'Built the Android app with Flutter and Kotlin, and the Windows app with C# and .NET.',
          'Built its own online shop on Cloudflare Workers, with signed activation codes and automatic emails.',
          'In charge of the product, the sales and the customer support.',
        ],
      },
    ],
    projects: ['desligo'],
    skills: ['Flutter', 'Kotlin', 'C#', '.NET', 'Cloudflare Workers'],
  },
  {
    company: 'Hutrit',
    where: 'Madrid, Spain, remote',
    logo: hutrit,
    roles: [
      {
        title: 'AI Product Engineer (Full-Stack)',
        period: 'Jun 2026 to Jul 2026',
        points: [
          'Built full-stack features and internal tools for AI-powered workflows.',
          'Designed dashboards that turn technical activity into business value, with real-time feedback and visible tasks.',
          'Wrote tests around authorization and sensitive data.',
        ],
      },
    ],
    skills: ['AI Products', 'WebSockets', 'Dashboards', 'Claude Code'],
  },
  {
    company: 'Cumorah Academy',
    where: 'Načeradec, Czechia, on site',
    logo: cumorah,
    roles: [
      {
        title: 'Career Development Representative (Internship)',
        period: 'Oct 2026 to Dec 2026',
        points: [
          'Helped students write professional CVs and look for internships, jobs and volunteer roles, with one-to-one feedback.',
          'Introduced an AI-assisted way to adapt a CV to each job post, and helped students keep track of their applications.',
        ],
      },
      {
        title: 'AV Specialist & Technical Support (Internship)',
        period: 'Sep 2026 to Dec 2026',
        points: [
          'Set up, tested and maintained the computers, projectors, screens and sound for classes, workshops and campus events.',
          'Gave on-site support to students, teachers and staff.',
        ],
      },
    ],
    skills: ['Mentoring', 'CV Writing', 'Technical Support', 'AV Systems'],
  },
];

export const otherWork: Job[] = [
  {
    company: 'DevAccelerator',
    where: 'London, United Kingdom, remote',
    logo: devAccelerator,
    roles: [
      {
        title: 'Founding Member',
        period: 'Mar 2026 to Present',
        points: ['A remote community of software developers: technical and career events, projects built together, and job opportunities shared across countries.'],
      },
    ],
    skills: ['Community', 'Networking', 'Collaboration'],
  },
  {
    company: 'Freelance',
    where: 'Remote',
    roles: [
      {
        title: 'Independent Data Analyst & Market Researcher',
        period: 'Dec 2023 to Jun 2026',
        points: ['Studied prices, market sentiment and on-chain data in fast-moving digital markets, to find patterns and measure risk.'],
      },
    ],
    skills: ['Data Analysis', 'Risk Analysis', 'DeFi', 'On-chain Data'],
  },
  {
    company: 'App Abundance',
    where: 'Turmero, Venezuela, remote',
    logo: appAbundance,
    roles: [
      {
        title: 'Founder & Freelance Web Developer',
        period: 'Oct 2022 to Dec 2025',
        points: ['My first professional programming work: websites for small businesses, from the first conversation to the handover and the support after launch.'],
      },
    ],
    skills: ['JavaScript', 'HTML', 'CSS', 'UI/UX'],
  },
  {
    company: 'Ferre Newlink',
    where: 'Maracay, Venezuela, hybrid',
    logo: ferreNewlink,
    roles: [
      {
        title: 'Digital Marketing & Content Manager',
        period: 'Apr 2024 to Sep 2024',
        points: ['Led campaigns and content with a small team, and used the results to decide what to do next.'],
      },
    ],
    skills: ['Content Strategy', 'Campaign Analytics', 'Team Leadership'],
  },
  {
    company: 'Freelance',
    where: 'Turmero, Venezuela, on site',
    roles: [
      {
        title: 'Independent Hardware & Software Repair Technician',
        period: 'Apr 2019 to Oct 2022',
        points: ['Repaired phones, computers and tablets for private customers: diagnosis, maintenance and basic data recovery.'],
      },
    ],
    skills: ['Hardware Repair', 'Diagnostics', 'Customer Support'],
  },
];
