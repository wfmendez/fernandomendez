import type { StaticImageData } from 'next/image';
import { collabMap } from './case-collab-map';
import { sallyDress } from './case-sally-dress';
import amarhtePaths from '@/assets/projects/amarhte-paths.jpg';
import cilFeedback from '@/assets/projects/cil-feedback.jpg';
import cilMock from '@/assets/projects/cil-mock.jpg';
import cilWriting from '@/assets/projects/cil-writing.jpg';
import estacaAssistant from '@/assets/projects/estaca-assistant.jpg';
import estacaHero from '@/assets/projects/estaca-hero.jpg';
import kenhionProduct from '@/assets/projects/kenhion-product-now.jpg';
import kenhionShop from '@/assets/projects/kenhion-shop-now.jpg';
import trayectoAscend from '@/assets/projects/trayecto-ascend.jpg';
import trayectoQuiz from '@/assets/projects/trayecto-quiz.jpg';
import trayectoVision from '@/assets/projects/trayecto-vision.jpg';

export type LogEntry = {
  // Missing in logbooks told by decisions instead of by date.
  date?: string;
  title: string;
  text: string;
  // Set on the first entry of each week: it opens a new part of the log.
  weekId?: string;
  image?: { src: StaticImageData; alt: string; caption: string };
  // A real excerpt from the project's code, highlighted at build time.
  code?: CodeExcerpt;
};

export type CodeExcerpt = {
  file: string;
  lang: 'js' | 'ts';
  caption: string;
  source: string;
  // Permalink for public repositories; private ones show the file name only.
  href?: string;
};

// How a project was built, step by step, shown at the end of its page. Usually
// dated and written from its git history.
export type CaseStudy = {
  slug: string;
  // Date of the latest entry (ISO), for the sitemap. Missing when undated.
  updated?: string;
  // Replaces the heading of dated logbooks.
  heading?: { title: string; intro: string };
  weeks: { id: string; label: string }[];
  entries: LogEntry[];
};

export const cases: CaseStudy[] = [
  collabMap,
  sallyDress,
  {
    slug: 'cil',
    updated: '2026-11-22',
    weeks: [
      { id: 'launch-day', label: 'Sep 29: Launch day' },
      { id: 'early-hours', label: 'Sep 30: Early hours' },
      { id: 'afternoon', label: 'Sep 30: Afternoon' },
      { id: 'october', label: 'October: Speaking' },
      { id: 'schools', label: 'November: Schools' },
    ],
    entries: [
      {
        date: 'Sep 29',
        weekId: 'launch-day',
        title: 'Cíl ships',
        text: 'Exam practice for B1, B2 and C1 in its own app. The name leaves "Cambridge" out on purpose, because it is an unofficial study aid. The web address and the repository still have it.',
      },
      {
        date: 'Sep 29',
        title: 'The site follows main, downloads follow tags',
        text: 'Every push updates the web app, while Android and Windows builds are only published from version tags. Vercel builds the Flutter web app itself with a pinned SDK, so no extra tokens are needed.',
      },
      {
        date: 'Sep 29',
        title: 'Made for laptops too',
        text: 'A navigation rail on desktop, constrained page widths, and writing, speaking and answer sheets reworked for wide screens.',
      },
      {
        date: 'Sep 29',
        title: 'AI reviews for writing',
        text: 'An optional review of a written answer through a serverless function: Groq first, Anthropic as a fallback, structured output and strict input limits. Drafts are not stored or logged, and the feedback keeps facts and valid spelling variants intact.',
        image: {
          src: cilWriting,
          alt: 'The Cíl writing editor: the B2 essay task and checklist on the left, a word counter and answer box on the right',
          caption: 'The writing editor, with word count, timer and review button',
        },
      },
      {
        date: 'Sep 30',
        weekId: 'early-hours',
        title: 'A goal of your own',
        text: 'An optional nickname, reason, target date and daily target. Encouragement after answers, study reminders, and illustrations that animate once and respect reduced motion.',
        image: {
          src: cilFeedback,
          alt: 'A solved exercise: the correct answer highlighted, a "Well done" card with a medal and the explanation of the rule',
          caption: 'Every answer comes with the reason it is right',
        },
      },
      {
        date: 'Sep 30',
        title: 'Signed Android downloads',
        text: 'Android releases publish on their own, without waiting for Windows, and the workflow refuses any APK that is not properly signed.',
      },
      {
        date: 'Sep 30',
        title: 'Feedback for every answer in the mock tests',
        text: 'After marking, each answer says whether it is correct, incorrect, partial or blank, and why. The explanations work offline.',
      },
      {
        date: 'Sep 30',
        title: 'Original papers and a free listening library',
        text: 'Practice papers written for Cíl with a comment for every answer, commented model essays, and British Council listening lessons linked rather than copied.',
        image: {
          src: cilMock,
          alt: 'The Mock tests screen listing papers written for Cíl, each with its time, questions and marks',
          caption: 'Mock tests written for Cíl, with the text included',
        },
      },
      {
        date: 'Sep 30',
        weekId: 'afternoon',
        title: 'Reviews that read what the learner wrote',
        text: 'The AI review first checks whether the answer does what the task asked, then builds its suggestions on the learner’s own sentences instead of rewriting them.',
      },
      {
        date: 'Sep 30',
        title: 'Three times the B1 practice',
        text: 'B1 items went from 21 to 63 across three new topics, plus an original B1 Reading paper.',
      },
      {
        date: 'Oct 1',
        weekId: 'october',
        title: 'A Speaking part for each level',
        text: 'B1, B2 and C1 each got their own Speaking tasks, with photographs for Part 2.',
      },
      {
        date: 'Oct 6',
        title: 'No paid review for random keystrokes',
        text: 'Thirty random words passed the 30-word minimum and cost two AI calls for an error. The server now checks that the answer reads as English before calling a model, with a threshold low enough never to turn a real answer away, and tells the learner what to fix.',
        code: {
          file: 'server/writing-review.cjs',
          lang: 'js',
          caption: 'The check runs before any provider is called. `common` holds about a hundred English function words.',
          href: 'https://github.com/wfmendez/cambridge-helper-cumorah/blob/fa4cc10/server/writing-review.cjs#L114-L135',
          source: `function looksLikeEnglish(text) {
  const words = text.toLowerCase().match(/[a-z]+/g) || [];
  if (!words.length) return false;
  return words.filter(word => common.has(word)).length / words.length >= 0.15;
}

// …inside validateInput():
if (!looksLikeEnglish(text)) {
  throw new ReviewError(422, 'This does not read as an answer in English yet. Write it in full ' +
    'English sentences, then ask for a review. Your draft is safe.');
}`,
        },
      },
      {
        date: 'Oct 21',
        title: 'Whole Speaking tests',
        text: 'Speaking used to be loose questions per part, so Part 4 never followed the topic of Part 3. Now each level has whole tests (12 at B2, 6 at B1 and C1), Part 3 is drawn as the exam prints it, and one button switches all four parts at once.',
      },
      {
        date: 'Nov 22',
        weekId: 'schools',
        title: 'A mode for schools',
        text: 'It has its own 12 speaking tests and 4 writing tasks. Practice and mock papers are still the general ones.',
      },
    ],
  },
  {
    slug: 'amarhte',
    updated: '2026-10-11',
    weeks: [
      { id: 'week-1', label: 'Week 1: Jul 14–20' },
      { id: 'week-2', label: 'Week 2: Jul 21–27' },
      { id: 'week-3', label: 'Week 3: Jul 28–Aug 3' },
      { id: 'wrap-up', label: 'Aug 4: Social links' },
      { id: 'autumn', label: 'October: Search and travellers' },
    ],
    entries: [
      {
        date: 'Jul 14',
        weekId: 'week-1',
        title: 'First version goes live: "Amarhte Relax"',
        text: 'A static site to get the studio online from day one. The same day, images and the mobile layout were fixed.',
      },
      {
        date: 'Jul 16',
        title: 'Migrated to Next.js, new support paths',
        text: 'The offer was reorganised into paths, the metadata localised and the headings made easier to navigate with a screen reader.',
        image: {
          src: amarhtePaths,
          alt: 'The "Cuatro caminos para volver a ti" section with arch-shaped photos',
          caption: 'An early design of the support paths, replaced on July 22',
        },
      },
      {
        date: 'Jul 20',
        title: 'The Dosha Test',
        text: 'An Ayurvedic quiz that scores answers into Vata, Pitta or Kapha, including mixed and balanced results, and hands the conversation over to WhatsApp.',
      },
      {
        date: 'Jul 21',
        weekId: 'week-2',
        title: 'Cutting the cart and the shop',
        text: 'The shop repeated what the support paths already offered. It went away, and its buttons led to a WhatsApp conversation instead of a checkout.',
      },
      {
        date: 'Jul 21',
        title: 'A colour for each dosha',
        text: 'Vata blue, Pitta terracotta, Kapha green. Quiz progress is saved in the browser, so visitors can pick up where they left off.',
      },
      {
        date: 'Jul 23',
        title: 'Shuffled questions and illustrated mascots',
        text: 'Questions and answer options change order on every attempt. Each result gets its own mascot and a personal invitation to continue on WhatsApp.',
      },
      {
        date: 'Jul 27',
        title: 'Less text up top, interactive paths',
        text: 'The hero was cut down to one headline and two buttons. The three cards under "What would you like to gift yourself today?" became dialogs where visitors pick a treatment and ask about it directly.',
      },
      {
        date: 'Jul 30',
        weekId: 'week-3',
        title: 'Official photos, video and "Amarhte Universe"',
        text: 'Low-resolution photos were replaced with the studio’s official ones. The El Reencuentro video arrived, along with a new page for projects in the making.',
      },
      {
        date: 'Aug 3',
        title: 'Online booking with Cal.com',
        text: 'The calendar was embedded on the booking page and tuned until the widget and the header lined up with no inner scrollbars.',
      },
      {
        date: 'Aug 4',
        weekId: 'wrap-up',
        title: 'Social links and the map',
        text: 'Instagram, Facebook, TikTok and YouTube in the footer, a social section on the About page and the final Google Maps link.',
      },
      {
        date: 'Oct 2',
        weekId: 'autumn',
        title: 'Three languages that Google can tell apart',
        text: 'Every page now tells search engines about its three languages, and the missing page joined the sitemap.',
      },
      {
        date: 'Oct 11',
        title: 'A page for a long layover',
        text: 'A page for travellers with hours to spare near Madrid airport, and a pilgrim experience with a 3D scene in Three.js.',
      },
    ],
  },
  {
    slug: 'estaca-caracas',
    updated: '2026-12-10',
    weeks: [
      { id: 'conference', label: 'Apr 23–25: Conference site' },
      { id: 'assistant', label: 'Apr 28: AI assistant' },
      { id: 'may', label: 'May: Contact and speed' },
      { id: 'portal', label: 'Jul 20: Portal' },
      { id: 'november', label: 'October: A second conference' },
      { id: 'christmas', label: 'December: Christmas' },
    ],
    entries: [
      {
        date: 'Apr 23',
        weekId: 'conference',
        title: 'A site for the stake conference, in a day',
        text: 'Schedule, invitation, contact form and complete SEO and social metadata, live the same day.',
      },
      {
        date: 'Apr 24',
        title: 'A full UX pass',
        text: 'After a try with two columns, the hero became one large image with the scripture over it, and content, mobile, desktop and performance were reviewed end to end.',
        image: {
          src: estacaHero,
          alt: 'Estaca Caracas hero: a scripture from Matthew 11:28 over a painting of Jesus embracing a woman and a child',
          caption: 'The hero, with the scripture over the image',
        },
      },
      {
        date: 'Apr 25',
        title: 'Its own domain and faster pages',
        text: 'Moved to estacacaracas.com, preloaded the main image, compressed photos, fixed contrast and layout shift, and added structured data for the organisation.',
      },
      {
        date: 'Apr 25',
        title: 'A contact form that adapts',
        text: 'Email comes first by default. The phone number only becomes required when someone chooses WhatsApp or a call, with a friendly fallback if sending fails.',
      },
      {
        date: 'Apr 28',
        weekId: 'assistant',
        title: 'An AI missionary assistant',
        text: 'A chatbot on Groq (Llama 3.1 8B) that answers from official Church content. It offers a free Book of Mormon and says it is an AI when asked.',
        image: {
          src: estacaAssistant,
          alt: 'The open assistant panel: suggested questions and an offer to request a free Book of Mormon',
          caption: 'The assistant, with suggested questions',
        },
      },
      {
        date: 'Apr 28',
        title: 'Local SEO for Caracas',
        text: 'Structured data for a religious organisation and its place, geographic metadata and local FAQs.',
      },
      {
        date: 'May 16',
        weekId: 'may',
        title: 'WhatsApp, one tap away',
        text: 'A floating WhatsApp button, with every tap counted.',
      },
      {
        date: 'May 21',
        title: 'Speed and security',
        text: 'A Content-Security-Policy, PWA icons, no layout shift on the hero, and interactive scripts deferred until the page is idle.',
      },
      {
        date: 'Jul 20',
        weekId: 'portal',
        title: 'From event page to information portal',
        text: 'After the conference, the site became a permanent portal about the stake and the Church instead of being taken down.',
      },
      {
        date: 'Oct 12',
        weekId: 'november',
        title: 'The portal announces the next conference',
        text: 'The same site invited people to the November 2026 stake conference, under a living-water theme.',
      },
      {
        date: 'Oct 14',
        title: 'Living water',
        text: 'New photos, a palette taken from the conference flyer (steel blue and soft teal) and small water animations: drops with ripples on headings, rising bubbles in the programme, waves above the contact form.',
      },
      {
        date: 'Oct 18',
        title: 'The assistant had gone quiet',
        text: 'Groq retired the model behind the assistant, so it had been answering only from its local fallback. It moved to a live model, failures now show up in the logs, and it is told today’s date in Caracas so it never speaks of the conference as past.',
      },
      {
        date: 'Oct 18',
        title: '133 tests on the real page',
        text: 'Unit tests run against the real HTML and scripts: form, assistant, schedule, structured data and sitemap. I run them by hand for now, not on every pull request. On their first run they found a mistake in the contact form, and I fixed it the same day.',
      },
      {
        date: 'Oct 18',
        title: 'Clearer data for search engines',
        text: 'A complete Event schema with a free offer, a WebSite schema, a sitemap that refreshes on each build, and a script I run by hand to tell Bing and other search engines about changes.',
      },
      {
        date: 'Dec 10',
        weekId: 'christmas',
        title: 'Two Christmas concerts',
        text: 'The site changed again, in red, to announce two free concerts in December.',
      },
    ],
  },
  {
    slug: 'kenhion-allen',
    updated: '2026-12-28',
    weeks: [
      { id: 'demo', label: 'Aug 12: Redesign demo' },
      { id: 'phases', label: 'Sep 25: Phases 0 to 3' },
      { id: 'checkout', label: 'Sep 29: Checkout and CI' },
      { id: 'collection', label: 'Oct 1–2: New collection' },
      { id: 'november', label: 'November: Repairs and a new design' },
      { id: 'december', label: 'December: Upkeep' },
    ],
    entries: [
      {
        date: 'Aug 12',
        weekId: 'demo',
        title: 'A redesign demo for the brand',
        text: 'A light boutique redesign of the shop, migrated the same day to Next.js with a fully responsive layout.',
      },
      {
        date: 'Sep 25',
        weekId: 'phases',
        title: 'Rebuilt in phases, one pull request each',
        text: 'Phase 0 set up the tooling: strict TypeScript, ESLint, Prettier, Vitest and Playwright. Every phase after it shipped as its own pull request.',
      },
      {
        date: 'Sep 25',
        title: 'Business rules first, with tests',
        text: 'The catalog and the cart were modelled with Zod and covered by tests before the new pages existed, including the 15% wholesale discount. It started at twelve pieces then, and at six since October 1.',
      },
      {
        date: 'Sep 25',
        title: 'A design system for the new brand',
        text: 'Brand tokens on Tailwind CSS v4, then a multi-page site: a shop with filters kept in the URL, services, gallery, about and FAQ.',
      },
      {
        date: 'Sep 29',
        weekId: 'checkout',
        title: 'Checkout with a PDF receipt',
        text: 'A checkout form validated with react-hook-form and Zod, a non-fiscal PDF receipt generated in the browser, and the order sent through WhatsApp.',
      },
      {
        date: 'Sep 29',
        title: 'Quality on every change',
        text: 'Continuous integration with unit tests, Playwright end-to-end tests with axe accessibility checks, and Lighthouse CI.',
      },
      {
        date: 'Oct 1',
        weekId: 'collection',
        title: 'The KA ELITE collection',
        text: 'A single catalog with new photos and a colour selector per product, and the brand emblem redrawn from the official logo.',
      },
      {
        date: 'Oct 1',
        title: 'Sharper, lighter photos',
        text: 'Product photos moved to AVIF at quality 90 and are served at the right width. The gold gradient slogan no longer clips.',
      },
      {
        date: 'Oct 1',
        title: 'A set counts as two pieces',
        text: 'The biker and top set now counts as two pieces toward the wholesale discount, as the client confirmed. The test states the rule in Spanish, with the prices worked out in cents.',
        code: {
          file: 'src/features/cart/pricing.test.ts',
          lang: 'ts',
          caption: 'Vitest. Three sets are three items but six pieces, so the 15% wholesale discount applies.',
          href: 'https://github.com/wfmendez/kenhion-allen/blob/1d93da3/src/features/cart/pricing.test.ts#L31-L43',
          source: `it('el conjunto cuenta como 2 piezas: 3 conjuntos activan el descuento al mayor', () => {
  const lines = resolveCartLines(
    [{ productId: 13, color: 'verde', size: 'M', qty: 3 }],
    products,
  );
  const totals = calculateTotals(lines);
  expect(totals.itemCount).toBe(3);
  expect(totals.wholesalePieces).toBe(6);
  expect(totals.isWholesale).toBe(true);
  // 3 × $44.67 = $134.01; 15% = $20.10
  expect(totals.discountCents).toBe(2010);
  expect(totals.totalCents).toBe(11391);
});`,
        },
      },
      {
        date: 'Oct 2',
        title: 'Changes the client asked for',
        text: 'Shipping, payments and the home and About copy updated with the client’s feedback.',
      },
      {
        date: 'Nov 9',
        weekId: 'november',
        title: 'The receipt starts before the tap',
        text: 'The PDF receipt used to start when the customer asked for it. Now the browser prepares it in the background when the confirmation opens. In a test on a slowed-down browser, a tap three seconds later took 0.4 seconds instead of 3.3. It was merged on November 28.',
      },
      {
        date: 'Nov 26',
        title: 'A review of the whole project',
        text: 'I reviewed the whole project and fixed what came out. One bad line no longer empties a saved cart. Phone numbers written with +58 and a zero are accepted. Order numbers use the date in Caracas. Each logic fix came with a test that fails without it.',
      },
      {
        date: 'Nov 26',
        title: 'The pages move to the new address',
        text: 'The shop already had its own domain, but its pages still gave Google and WhatsApp the old address, and shared links had no picture. I fixed the domain in the code and made a share picture for each product. Browser tests now check the address on the public pages.',
      },
      {
        date: 'Nov 28',
        title: 'New design, same brand',
        text: 'Black, red, gold and the slogan stayed. Product photos now sit on an ivory background, the basket keeps the total in view and the checkout shows its steps. The next day the slogan changed to Pinyon Script, the font the client chose from six options.',
        image: {
          src: kenhionShop,
          alt: 'Kenhion Allen shop page: filters, sorting, search and three products on an ivory background',
          caption: 'The shop, with filters kept in the URL',
        },
      },
      {
        date: 'Dec 28',
        weekId: 'december',
        title: 'December upkeep',
        text: 'I moved Next.js, the image library and the form library to newer versions and ran all the tests again. I left the PDF library out, because its update had passed the checks and then failed to deploy. A new try deployed well, and I merged it the same evening.',
        image: {
          src: kenhionProduct,
          alt: 'Product page for the men’s short: price, colours, sizes, quantity and the wholesale offer',
          caption: 'A product page today: colour, size and the wholesale price',
        },
      },
    ],
  },
  {
    slug: 'trayecto',
    updated: '2026-12-29',
    weeks: [
      { id: 'april', label: 'April: The MVP' },
      { id: 'may', label: 'May: Job Hub' },
      { id: 'june', label: 'June: Vision & Ascend' },
      { id: 'rebrand', label: 'Jun 29: Trayecto' },
      { id: 'september', label: 'September: Relaunch' },
      { id: 'october', label: 'October: One journey' },
      { id: 'december', label: 'December: An agent' },
    ],
    entries: [
      {
        date: 'Apr 17',
        weekId: 'april',
        title: 'Day one of code: the MVP',
        text: 'The project began in November 2025; the code starts here, as a learning platform. On its first day it already had course search, quizzes, PDF completion certificates, Google sign-in, file uploads and a welcome email.',
      },
      {
        date: 'Apr 18',
        title: 'An AI tutor inside every lesson',
        text: 'Assignments, a lesson editor and an AI tutor that answers in the context of the lesson. The same day: the landing page, SEO, rate limiting and video progress tracking.',
      },
      {
        date: 'May 12',
        weekId: 'may',
        title: 'CV Builder with AI',
        text: 'Six templates and a language selector. Four days later it grew into the Job Hub: match score, cover letters and a drag-and-drop board for applications.',
      },
      {
        date: 'Jun 1',
        weekId: 'june',
        title: 'Two products instead of one catalog',
        text: 'The platform split into Vision, for personal clarity, and Ascend, the path to a remote job. Two days later the course catalog left the main flow.',
        image: {
          src: trayectoAscend,
          alt: 'Ascend landing page: "El ascenso a tu empleo remoto" with a mountain path illustration',
          caption: 'Ascend, the job-search half of the product',
        },
      },
      {
        date: 'Jun 5',
        title: 'English and Spanish, LinkedIn import',
        text: 'A global EN/ES switch, sign-in with LinkedIn and GitHub, profile import from a LinkedIn PDF, and remote job search across We Work Remotely and Remotive.',
      },
      {
        date: 'Jun 10',
        title: 'Getting paid from Venezuela',
        text: 'Three pricing tiers and access by product. Card payments were not ready, so people could buy through WhatsApp with payment methods that work in Venezuela. It still works that way.',
      },
      {
        date: 'Jun 13',
        title: 'A personality test with its own model',
        text: 'Forty questions, sixteen profiles, and the remote roles that fit each one. It is public, and people can take it and share the result without an account.',
        image: {
          src: trayectoQuiz,
          alt: 'The Trayecto personality test start card: "¿Cuál es tu perfil de carrera remota?"',
          caption: 'The free test, open without an account',
        },
      },
      {
        date: 'Jun 15',
        title: 'Installable app with push notifications',
        text: 'Trayecto became a PWA with a bottom navigation bar on phones, push notifications and an Ikigai canvas.',
      },
      {
        date: 'Jun 16',
        title: 'Vision becomes free',
        text: 'Vision opened to every user at no cost, so anyone can start with clarity before paying for the job search.',
        image: {
          src: trayectoVision,
          alt: 'Vision landing page: "Primero el árbol. Luego el bosque."',
          caption: 'Vision, free for everyone',
        },
      },
      {
        date: 'Jun 19',
        title: 'A test suite and a change policy',
        text: 'Coverage for sign-in, payment webhooks, the browser extension and core helpers, plus a written policy for how changes are developed and tested.',
      },
      {
        date: 'Jun 29',
        weekId: 'rebrand',
        title: 'The platform becomes Trayecto',
        text: 'A complete rebrand, down to the database: the columns got the new name, and the code kept its old field names through a mapping, so the forms did not have to change.',
      },
      {
        date: 'Sep 20',
        weekId: 'september',
        title: 'Cheaper, faster AI',
        text: 'Groq went first and Claude only stepped in when the quota ran out. Since December it also steps in when Groq fails or is too slow. The fixed part of the CV prompt comes first so it gets cached, and job-post analysis is cached by a hash of the listing.',
      },
      {
        date: 'Sep 29',
        title: 'Audit before the relaunch',
        text: 'A security and quality pass: patched dependencies, rate limits on the AI endpoints, CI on every change and a playbook for the relaunch.',
      },
      {
        date: 'Oct 2',
        weekId: 'october',
        title: 'One journey instead of two products',
        text: 'The navigation became a map of the whole product: four regions, ten stops, branches and parallel routes. One file describes the map, and a test checks that every stop links to a page that exists.',
        code: {
          file: 'lib/journey.test.ts',
          lang: 'ts',
          caption: 'The test walks the app directory, turns every page.tsx into a route pattern and checks each link on the map against them.',
          source: `describe("cada enlace existe como página", () => {
  const appDir = join(process.cwd(), "app");
  const routes: RegExp[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name === "page.tsx") {
        const url = "/" + relative(appDir, dir).split(sep).filter((seg) => !/^\\(.*\\)$/.test(seg)).join("/");
        routes.push(new RegExp("^" + url.replace(/\\[[^\\]]+\\]/g, "[^/]+").replace(/\\/$/, "") + "/?$"));
      }
    }
  };
  walk(appDir);

  const hrefs = [
    ...STOPS.flatMap((s) => [...s.tools.map((t) => t.href), ...(s.aliases ?? [])]),
    ...ROUTES.flatMap((r) => [r.href, ...r.tools.map((t) => t.href)]),
    ...REGIONS.flatMap((r) => [r.href, ...(r.landing ? [r.landing] : [])]),
  ];

  it.each(hrefs)("%s", (href) => {
    expect(routes.some((re) => re.test(href))).toBe(true);
    // …plus a check that Vision tabs exist
  });
});`,
        },
      },
      {
        date: 'Oct 2',
        title: 'Three languages, enforced in CI',
        text: 'Spanish, English and Portuguese moved to keyed catalogs. A scanner reads the code and counted 4,448 hard-coded Spanish strings; CI fails if a file adds new ones. By Oct 20 the count was down to 1,141.',
      },
      {
        date: 'Oct 5',
        title: 'The map as an illustrated world',
        text: 'A layered 2.5D scene with gentle parallax. A traveller with a backpack and cape stands at the next suggested stop and walks there when progress moves; people can change its skin, hair, cape and glasses. Without animation for reduced motion.',
      },
      {
        date: 'Oct 6',
        title: 'A schema guard for production',
        text: 'A new database column that had not been pushed yet can no longer take the site down. The browser extension also connects in one click, without copying a token. It is not published in the Chrome store yet.',
      },
      {
        date: 'Oct 19',
        title: 'The AI report becomes free',
        text: 'The AI report at the end of the compass, the part where people map their profile and goals, is now free for everyone. People who are ready for the job search also see a letter from me, with my email and LinkedIn.',
      },
      {
        date: 'Oct 20',
        title: 'Dropping the English module',
        text: 'It was failing in production and competes in a crowded market, so it was removed rather than patched. Old links redirect to the dashboard and no data was deleted.',
      },
      {
        date: 'Dec 29',
        weekId: 'december',
        title: 'An agent, for administrators only',
        text: 'It guides the job search week by week. The weekly plan comes from rules, not from AI. It still has to be tested with real accounts and the real AI.',
      },
    ],
  },
];

export const getCase = (slug: string) => cases.find(c => c.slug === slug);
