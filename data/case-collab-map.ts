import type { CaseStudy } from './cases';

// Told by decisions, without dates, screenshots or code: the system is
// private to Collab Collective Studio.
export const collabMap: CaseStudy = {
  slug: 'collab-map',
  name: 'Collab Map',
  eyebrow: 'Collab Collective Studio · 2026',
  tagline: 'Every store, on one map.',
  intro:
    'A field-sales platform for teams that visit more than 5,000 retail stores. Managers follow every brand and territory on one live map; reps check in from their phones, store by store. The system is private, so this page tells how it works instead of showing it.',
  figure: 'collab-map',
  heading: {
    title: 'How it was built, decision by decision',
    intro: 'The problem, the choices that shaped the system and what they changed. Decisions are marked in red.',
  },
  facts: [
    { label: 'Year', value: '2026' },
    { label: 'Role', value: 'Architecture and full-stack development' },
    { label: 'Stack', value: 'Next.js · Supabase · PostGIS · Airtable' },
  ],
  stats: [
    { value: '5,000+', label: 'stores' },
    { value: '4×', label: 'faster logging' },
  ],
  weeks: [
    { id: 'problem', label: 'The problem' },
    { id: 'data', label: 'Data' },
    { id: 'routes', label: 'Routes' },
    { id: 'field', label: 'In the field' },
    { id: 'result', label: 'Result' },
  ],
  entries: [
    {
      weekId: 'problem',
      kind: 'problem',
      title: 'Several brands, no single view',
      text: 'Each brand tracked its visits in its own Airtable base. Field reps worked across territories, and managers had no one place to see which stores had been visited.',
    },
    {
      weekId: 'data',
      kind: 'decision',
      title: 'One map over several bases',
      text: 'The brands keep working in Airtable, which stays the source of truth. The platform reads every base, matches the records store by store and shows one pin per store. GPS trails and proof of visits, too much data for Airtable, go to Supabase with PostGIS.',
    },
    {
      kind: 'build',
      title: 'Changes that arrive on their own',
      text: "When a store or its status changes, the managers' map hears about it through Server-Sent Events, with no need to reload. A cache that expires keeps the reads fast.",
    },
    {
      kind: 'build',
      title: 'Geocoding that can run twice',
      text: 'A scheduled job turns thousands of addresses into coordinates. It is idempotent: if it stops halfway or runs again, it neither duplicates work nor exhausts the API quota.',
    },
    {
      weekId: 'routes',
      kind: 'build',
      title: 'A route optimizer in four passes',
      text: 'It starts with the nearest neighbour to get a first route, then improves it with 2-opt, Or-opt and 3-opt. The rep follows the result with turn-by-turn navigation inside the app.',
    },
    {
      weekId: 'field',
      kind: 'design',
      title: 'Made for a phone, standing in a store',
      text: 'The rep app is mobile-first: a carousel of nearby stores and a check-in tied to the place. A Kalman filter smooths the GPS signal so the position does not jump around.',
    },
    {
      kind: 'decision',
      title: 'One sign-in, two roles',
      text: 'Managers and reps sign in with Google and get different screens. The middleware sends each one to their side, and the admin routes check the role again before they answer.',
    },
    {
      weekId: 'result',
      kind: 'result',
      title: 'Visits logged four times faster',
      text: 'Reps log a visit 4× faster than before, and managers see the state of more than 5,000 stores, across brands and territories, on a single map.',
    },
  ],
};
