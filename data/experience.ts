// Career timeline on the About page. `highlight` is an optional lead-in whose
// `strong` part renders bold, placed before `description`.
export type TimelineEntry = {
  period: string;
  title: string;
  company: string;
  description: string;
  highlight?: { before: string; strong: string };
  skills: string[];
};

export const timeline: TimelineEntry[] = [
  {
    period: 'Oct 2025 to Present',
    title: 'Full-Stack Product Engineer & Automation Systems Manager',
    company: 'Collab Collective Studio, Miami, FL, Remote',
    highlight: { before: 'Architected and shipped ', strong: 'Collab Map' },
    description:
      ', a field-sales operations platform coordinating 5,000+ retail locations, with a real-time dashboard, a mobile-first rep app, GPS-assisted check-ins and route optimization. Now building Spotters, the phone app that came out of it. Also built AI automation workflows (n8n, APIs) and integrated Shopify, Airtable, GoHighLevel and Odoo.',
    skills: ['Next.js', 'TypeScript', 'Supabase', 'n8n', 'AI Agents'],
  },
  {
    period: 'Jan 2023 to Present',
    title: 'Co-Founder & AI Automation Architect',
    company: 'NexDevp, Bogotá, Colombia, Remote',
    description:
      'Co-founded a studio that builds custom software, AI agents and process automation for businesses. Led the architecture of production products (web apps, Flutter apps, PWAs and internal tools). Eight of the projects in this portfolio are its work.',
    skills: ['Full-Stack', 'AI Agents', 'n8n', 'Flutter', 'Architecture'],
  },
  {
    period: 'Jun 2026 to Jul 2026',
    title: 'AI Product Engineer (Full-Stack)',
    company: 'Hutrit, Madrid, Spain, Remote',
    description:
      'Built full-stack features and internal tools for AI-powered workflows: dashboards that turn technical activity into business value, real-time feedback and task visibility, and tests around authorization and sensitive data.',
    skills: ['AI Products', 'WebSockets', 'Dashboards', 'Claude Code'],
  },
  {
    period: 'Sep 2026 to Dec 2026',
    title: 'AV Specialist & Technical Support (Internship)',
    company: 'Cumorah Academy, Načeradec, Czechia, On-site',
    description:
      'Set up, tested and maintained the computers, projectors, displays and sound for classes, workshops and campus events, and gave on-site support to students, teachers and staff.',
    skills: ['Technical Support', 'AV Systems', 'Troubleshooting'],
  },
  {
    period: 'Mar 2026 to Present',
    title: 'Founding Member',
    company: 'DevAccelerator, London, UK, Remote',
    description:
      'Founding member of a remote community of software developers and tech professionals: technical and career events, collaborative projects, and shared job opportunities across international markets.',
    skills: ['Community', 'Networking', 'Collaboration'],
  },
  {
    period: 'Dec 2023 to Jun 2026',
    title: 'Independent Data Analyst & Market Researcher',
    company: 'Freelance, Remote',
    description:
      'Analyzed price behaviour, market sentiment and on-chain data in fast-moving digital markets, building research workflows that turned complex data into actionable, risk-aware insights.',
    skills: ['DeFi', 'Blockchain', 'On-chain Analytics', 'Data'],
  },
  {
    period: 'Oct 2022 to Dec 2025',
    title: 'Founder & Freelance Web Developer',
    company: 'App Abundance, Turmero, Venezuela, Remote',
    description:
      'My first professional programming practice: end-to-end responsive websites for small businesses, from discovery and requirements to UI, backend integration, handover and post-launch support.',
    skills: ['JavaScript', 'HTML', 'CSS', 'UI/UX', 'GitHub'],
  },
  {
    period: 'Apr 2024 to Sep 2024',
    title: 'Digital Marketing & Content Manager',
    company: 'Ferre Newlink, Maracay, Venezuela, Hybrid',
    description:
      'Led digital marketing and content operations: campaigns, a small cross-functional team, and performance metrics to grow brand visibility, leads and engagement.',
    skills: ['Marketing Strategy', 'Team Leadership', 'Content'],
  },
];
