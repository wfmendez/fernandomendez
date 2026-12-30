// Every project in the gallery and everything its page says, except pictures
// (data/pictures.ts) and the step-by-step log that some of them have
// (data/cases.ts). The order here is the order of the home page, where the
// featured ones go first and large.

export const kinds = {
  client: 'Client work',
  own: 'My own product',
  community: 'Volunteer work',
} as const;

export type Kind = keyof typeof kinds;
export type Note = { title: string; text: string };

export type Project = {
  slug: string;
  featured?: boolean;
  name: string;
  line: string;
  kind: Kind;
  // Replaces the name of the kind on the project's page.
  kindNote?: string;
  dates: string;
  status: string;
  // Missing for private systems and for sites that are offline.
  url?: string;
  code?: string;
  // Background and text colour, from the project's own brand.
  tone: [string, string];
  what: string;
  why?: string;
  part: string;
  stack: string[];
  numbers: { value: string; label: string }[];
  good: Note[];
  bad: Note[];
  next?: string;
  // A later product that was born from this one.
  after?: {
    name: string;
    // How the first product is called in the comparison.
    from: string;
    tone: [string, string];
    title: string;
    text: string;
    status: string;
    url: string;
    stack: string[];
    changes: { what: string; before: string; now: string }[];
  };
};

export const projects: Project[] = [
  {
    slug: 'collab-map',
    featured: true,
    name: 'Collab Map and Spotters',
    line: 'A map of 5,000+ stores for a field team, and the phone app born from it',
    kind: 'client',
    kindNote: 'Company work, at Collab Collective Studio',
    dates: 'Apr 2026 to Dec 2026',
    status: 'Private. The web map is in daily use and the phone app is in testing',
    tone: ['#cbff47', '#0a0a0a'],
    what: 'Collab Map put every store that a field sales team visits on one live map, for reps to plan a route and managers to see the status. It led to a newer map that reps open every day, and then to Spotters, a phone app.',
    why: 'Each brand kept its visits in its own Airtable base. Managers had no single place to see which stores had been visited.',
    part: 'I designed the architecture of Collab Map and built it full stack. I wrote most of the later map code and most of Spotters. Two other engineers also wrote code for these products. One of them set up the empty phone project and reviewed part of my work. The screen designs of the app came from the product owner. Claude Code was my coding assistant.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostGIS', 'Airtable', 'Google Maps', 'Mapbox', 'NextAuth', 'Vercel', 'Vitest'],
    numbers: [
      { value: '5,000+', label: 'stores on one map' },
      { value: '4.7 s', label: 'to load one rep’s week in the route planner, down from about 50' },
      { value: '3,000', label: 'automated tests pass in the code behind Spotters, 517 of them for the phone app' },
    ],
    good: [
      {
        title: 'One map over many databases',
        text: 'The brands kept working in Airtable. Collab Map read every base, matched the records store by store and showed one pin per store.',
      },
      {
        title: 'Routes by real driving time',
        text: 'The first optimizer measured straight lines. Since August the routes use real driving times, and since October the rep chooses where the route starts and ends. If the driving times fail, the planner uses straight lines and says so.',
      },
      {
        title: 'A published route is a contract',
        text: 'A rep drove to a store that had been taken off the route during the day. After that, each change to a published route made a new version, asked for a reason and recorded who did it.',
      },
      {
        title: 'Spotters keeps every visit on the phone',
        text: 'With no signal, a visit waits on the phone and is sent later. It leaves the phone only when the server confirms it, and a visit sent twice is saved once. I tested it in airplane mode in the test environment. The check in production comes next.',
      },
    ],
    bad: [
      {
        title: 'A renamed field could stop the map',
        text: 'The team renames fields in Airtable, and Airtable rejects a whole request if one name is unknown. I first met this in April, and renames broke forms or maps again in July, September and November. The forms and the store reads now use permanent field IDs, and a monitor checks the fields every six hours.',
      },
      {
        title: 'An empty map looked like a normal one',
        text: 'My code expected the zone number before the word Zone, and the data had it after. The map and the store search came back empty for people with a zone, with no error. I made both orders work and added a daily check that raises an alert.',
      },
      {
        title: 'Tests came late to the map',
        text: 'Collab Map had type checks but no tests. The first ones came in August, in the next platform. By late September there were 1,489, but they only ran by hand. OnSpot had automatic checks from its second commit.',
      },
      {
        title: 'Spotters asked for a visit already made',
        text: 'A store visited in the app still said that it needed a visit, because its colour was a copy from Airtable. Now the server works out the priority on every read, with the visits from both places.',
      },
    ],
    after: {
      name: 'Spotters',
      from: 'Collab Map',
      tone: ['#121212', '#00ef4a'],
      title: 'Then came Spotters, the phone app',
      text: 'Reps open the web map first every day to see which stores to visit. In the older web forms, a lost signal could leave a visit half saved. That led to Spotters, the phone app for the crew of OnSpot, Collab’s retail network. It shows the stores to visit today, nearest first, as a list or on a map, and keeps each visit until the server has it.',
      status: 'Spotters is now in its testing period.',
      url: 'https://www.getitonspot.com',
      stack: ['Expo', 'React Native', 'TypeScript', 'Mapbox', 'Next.js', 'Supabase', 'PostGIS', 'EAS Update', 'Vitest'],
      changes: [
        { what: 'Where it runs', before: 'In the browser, on a computer or a phone', now: 'An installed app for iPhone and Android' },
        { what: 'The map', before: 'Google Maps, with one pin per store', now: 'Mapbox, with the priority colours that reps already knew' },
        { what: 'Which stores', before: 'The rep picked a zone and built a route', now: 'The stores to visit today, nearest first' },
        { what: 'A visit', before: 'The position, the time and a note', now: 'The location, photos and answers for each product' },
        { what: 'No signal', before: 'The visit was not saved, with no second try', now: 'The visit waits on the phone and is sent later' },
        { what: 'Official record', before: 'Airtable, with the visit locations in Supabase', now: 'A Postgres database, with Airtable only as a temporary bridge' },
      ],
    },
  },
  {
    slug: 'sally-dress',
    featured: true,
    name: 'Sally Dress',
    line: 'The online shop of a women’s dress brand in Peru, with an AI assistant',
    kind: 'client',
    dates: 'Oct 2026 to Nov 2026',
    status: 'Live',
    url: 'https://sally-dress.com',
    tone: ['#efd9d3', '#2e2624'],
    what: 'A complete online shop for a women’s dress brand in Peru, with stock per size, order tracking and a loyalty club. Customers pay by card or with Yape and Plin, Peru’s mobile wallets, and an AI assistant answers from the real catalog. The owner runs products, orders and the home page from a panel.',
    why: 'The brand sold from a WordPress shop. The owner had her own design for a new one, and wanted to change its photos and announcements herself.',
    part: 'I built it through NexDevp, the studio I co-founded, from the owner’s own design. My 86 merged pull requests run from October 11 to November 18, 2026. The shop has also changed from the owner’s account since November 17, and I do not count those changes as mine.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Izipay', 'Claude', 'Vitest', 'Playwright'],
    numbers: [
      { value: '3 KB', label: 'of orders read to build a product page, down from 2.1 MB' },
      { value: '42', label: 'old WordPress addresses that still lead to a page' },
      { value: '157', label: 'tests in the first test suite, up from zero' },
      { value: '86', label: 'my merged pull requests' },
    ],
    good: [
      {
        title: 'Card payments that never see the card',
        text: 'Card numbers stay inside the payment provider’s own form. A card order counts as paid only when the provider confirms its exact total, even if the customer closes the tab.',
      },
      {
        title: 'A move from WordPress without broken links',
        text: 'All 42 addresses of the old site still end on a page of the new one. Past orders and customers came along, and nobody was signed up for marketing on the way.',
      },
      {
        title: 'The owner can change the home page from her phone',
        text: 'She sees a live preview, and nothing changes in the shop until she publishes. The panel converts iPhone videos in the browser, because my first version rejected them.',
      },
    ],
    bad: [
      {
        title: 'The tests came a month late',
        text: 'I started the shop on October 8 and had no tests until November 10, two days before the planned opening. Then I added 157, including two customers racing for the last unit, and made them part of every change.',
      },
      {
        title: 'A pay button that did not pay',
        text: 'The card step had two pay buttons, and the one fixed at the bottom only scrolled up to the form. Whoever tapped it was never charged. I fixed it three days after adding card payments, before the shop opened, and now that button sends the payment.',
      },
      {
        title: 'Order emails that never left',
        text: 'The confirmation email was written, but nothing sent it, and the sender address used a domain that did not exist. I found both in opening week, fixed the address and added an email for each step of an order.',
      },
      {
        title: 'Every product page read all past orders',
        text: 'To suggest pieces bought together, the server read the whole order history each time it built a product page. Now it asks only for the orders it needs, and the catalog comes from a cache.',
      },
    ],
    next: 'I also built a connector so the owner can check stock or mark an order as sent by asking Claude. It stays closed until I finish its sign-in and test it from start to finish.',
  },
  {
    slug: 'trayecto',
    featured: true,
    name: 'Trayecto',
    line: 'An AI career platform for people in Latin America who want a remote job',
    kind: 'own',
    dates: 'Nov 2025 to today',
    status: 'Live',
    url: 'https://trayecto.app',
    tone: ['#060d1a', '#ffffff'],
    what: 'Trayecto takes a person from not knowing where to start to sending a job application. It has personality tests and a free AI report, then a CV builder, cover letters, a search for remote jobs and a board to follow each application. It works in Spanish, English and Portuguese.',
    why: 'Many remote jobs are open to people in Latin America, but few of them know how to reach those jobs. I see a lack of method, not a lack of talent.',
    part: 'I founded it in November 2025, and I am the only developer. I did the product, the design and the code, from the first commit on April 17, 2026. I work with AI coding assistants, and I decide and merge every change.',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL (Supabase)', 'Prisma', 'NextAuth', 'Groq', 'Anthropic', 'Vitest'],
    numbers: [
      { value: '1,046', label: 'automated tests, run on every pull request' },
      { value: '10', label: 'stops in one map, up to the job offer' },
      { value: '3', label: 'languages' },
      { value: '609', label: 'commits since April 17, 2026' },
    ],
    good: [
      {
        title: 'Less AI made the CV builder better',
        text: 'The CV builder asked a model for three full rewrites and used a judge to pick one. Now it asks for one rewrite, and plain code makes a short list of the experience first, then cuts the CV to one page and checks it.',
      },
      {
        title: 'Code that stops the AI from inventing facts',
        text: 'CVs, letters and LinkedIn texts share the same truth rules in the prompt. Then code removes figures and skills that the person’s own data does not support.',
      },
      {
        title: 'One map, and a test that walks it',
        text: 'In October two separate products became one journey with ten stops. A test reads the app folder and fails if a stop links to a page that does not exist.',
      },
      {
        title: 'Translation became a number I could lower',
        text: 'I added a scanner that counted 4,448 hard-coded Spanish texts, and a test fails if a file adds new ones. The count is now 1,140, and admin pages, emails and PDFs are still pending.',
      },
    ],
    bad: [
      {
        title: 'I built too many things for one person',
        text: 'It grew from a course platform into tests, job tools, an English module and a finance module. In my September review I wrote that this was too much for one person, and in October I removed the English module.',
      },
      {
        title: 'One model change broke every AI feature',
        text: 'About 30 places in the code called the same model by name, and in September the provider took it out of my plan. I moved them all to one shared client. For most tools, such as CVs and letters, a second provider now answers if the first one fails.',
      },
      {
        title: 'A merge took the login down for ten minutes',
        text: 'I merged a change that needed a new database column before I added the column, and sign-in failed. Now each production deploy compares the code with the database first and stops if something is missing.',
      },
      {
        title: 'The app said yes when the answer was no',
        text: 'The browser extension said “Saved” and saved nothing, and the sign-up page welcomed people without sending the link they needed. I found both in a December review and fixed them.',
      },
    ],
    next: 'I built an agent that guides the job search week by week, and only administrators can see it for now. Its weekly plan comes from rules, not from AI.',
  },
  {
    slug: 'desligo',
    featured: true,
    name: 'Desligo',
    line: 'An app for Windows and Android that blocks pornography, for adults who have decided to quit',
    kind: 'own',
    dates: 'Dec 2026 to today',
    status: 'On sale',
    url: 'https://desligo.com',
    tone: ['#a9d2ff', '#2a1236'],
    what: 'Desligo blocks adult sites on Windows computers and Android phones. On Windows it also checks searches and closes adult games and programs. There the person can seal the app too, and then removing it takes a request and a wait of 7 days. Both versions count the days without pornography and offer a one-minute breathing pause. It is not a treatment, and it does not replace a professional.',
    why: 'I believe that nobody should have to depend only on willpower. Desligo puts a barrier in the hardest moment and stays with the person day by day, without guilt.',
    part: 'I founded it and I made it alone: the idea, the brand, both apps, the online shop and the website in three languages. I work with AI coding assistants, and I decide every change. I also take care of the sales and the customer support.',
    stack: ['Flutter', 'Kotlin', 'C#', '.NET 10', 'JavaScript', 'Cloudflare Workers', 'Cloudflare D1', 'Python'],
    numbers: [
      { value: '249', label: 'automated tests written for the two apps and the shop' },
      { value: '2,613', label: 'shared test cases that check both the Kotlin and the C# code' },
      { value: '3', label: 'languages on the website and in the shop' },
      { value: '76', label: 'commits from December 22 to 29, 2026' },
    ],
    good: [
      {
        title: 'Two apps, one set of cases',
        text: 'The code for the rules is written twice, in Kotlin for Android and in C# for Windows, and both versions are tested with the same cases. The Android app on sale uses only part of these rules: it does not read words, and Cloudflare’s family filter decides which sites to block.',
      },
      {
        title: 'No account to create',
        text: 'The device shows a short code, the shop signs it with an end date, and the app checks that signature by itself. If someone stops paying, the protection stays on.',
      },
      {
        title: 'A relapse does not erase the progress',
        text: 'The day count starts again, but the places and badges already earned stay. The app saves only the first and the last relapse date, so there is no list of them.',
      },
      {
        title: 'The limits are on the sales page',
        text: 'The page says that Desligo does not block everything, that it can be removed and that it does not replace a professional. People can read this before they pay.',
      },
    ],
    bad: [
      {
        title: 'The Android app does less than I planned',
        text: 'My full Android version needs a special permission to read words and searches. Google’s guidance says that apps with this permission can be blocked when they are downloaded from the internet, so I made a lighter version for the public.',
      },
      {
        title: 'The filter stopped searches for help',
        text: 'The first version already allowed some searches for help, but it stopped many others about recovery, because one word was enough to block them. I corrected it the same day by adding more phrases to the allowed list. The list is not complete.',
      },
      {
        title: 'A guided conversation that I removed',
        text: 'I added a written conversation with buttons for difficult moments, and three days later I took it out because it did not make sense to me. I kept something simpler: call or write to someone you trust.',
      },
      {
        title: 'Turning on the Android filter was confusing',
        text: 'In a test on a phone, the steps led to the wrong screen in the settings. I rewrote them with the exact names that Android shows, and now the app warns the person if the filter is not on.',
      },
    ],
  },
  {
    slug: 'sce-core',
    name: 'SCE Core',
    line: 'A private app to run a company’s budgets, approvals, expenses and payroll',
    kind: 'client',
    dates: 'Jun 2026 to Dec 2026',
    status: 'Private, for the internal use of the client',
    tone: ['#1d4ed8', '#ffffff'],
    what: 'SCE Core follows a job from the first budget to the final payment. The team drafts budgets, managers approve them, and expenses are logged against the approved amount in real time. It also covers fund requests, invoices and payroll, and it is for the internal use of the client.',
    why: 'A budget, its approvals and its real expenses belong in one place. That way, overspending shows up while the job is still open.',
    part: 'We built it at NexDevp, the studio I co-founded. I set up the project and its database and wrote the first modules, from sign-in and the approval flow to the live balance and the client PDF. My co-founder has led the daily development since August and wrote most of the code, including the tests and the speed work.',
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Resend', 'Vitest', 'GitHub Actions'],
    numbers: [
      { value: '13', label: 'states a budget can be in, from draft to paid' },
      { value: '328', label: 'test files, run on every pull request' },
      { value: '2.1 s to 1.3 s', label: 'expenses page in September, before and after moving the server next to the database' },
    ],
    good: [
      {
        title: 'Approvals follow one path',
        text: 'A budget moves only through the allowed steps, the server checks each one and every move is recorded. I wrote that map of steps in the first commit, and it has grown from 10 states to 13.',
      },
      {
        title: 'Access rules live in the database',
        text: 'Every table has its own access rules. The database decides who can see a profit margin, not only the screen.',
      },
      {
        title: 'Every change runs the tests',
        text: 'Style checks, type checks, tests and a full build run on every pull request. We added the first tests in September, three months after the first commit.',
      },
    ],
    bad: [
      {
        title: 'The app said saved when it was not',
        text: 'In one case the database refused a change and the app still showed it as done. Now, when somebody changes a budget, the app checks that a row really changed before it records the step or tells anyone.',
      },
      {
        title: 'It was not ready for phones',
        text: 'The app could be installed on a phone, but a fixed side menu took more than half of the screen. We fixed it in September and then measured 13 screens at four widths.',
      },
      {
        title: 'We guessed about speed and were wrong',
        text: 'Our first two ideas about why the app felt slow were false. The real cause was the distance between the server and the database, and we only found it when we measured.',
      },
      {
        title: 'I built two modules on sample data',
        text: 'In August I wrote the documents and work progress modules as screens with example data and no real records behind them. We replaced the first one five days later and deleted the other in September.',
      },
    ],
  },
  {
    slug: 'tina-cabrera',
    name: 'Tina Cabrera',
    line: 'The website of a hair and beauty salon in Madrid, with online booking',
    kind: 'client',
    dates: 'Sep 2026 to Dec 2026',
    status: 'Live',
    url: 'https://www.tinacbeautysalon.com',
    tone: ['#56633a', '#ffffff'],
    what: 'A website for a hair and beauty salon in Tres Olivos, Madrid. Visitors see the services and past work, ask for a gift voucher and book a time without leaving the site. The owner changes services, photos, promotions, reviews and opening hours from a panel.',
    why: 'The salon needed a new site that anyone can use without effort, older visitors included. The owner also had to keep it up to date without touching code.',
    part: 'I designed and built it through NexDevp, the studio I co-founded, and all 40 merged pull requests are mine. The booking calendar is Treatwell’s, placed inside our page.',
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Treatwell', 'Vercel'],
    numbers: [
      { value: '100', label: 'Lighthouse accessibility score, home page on a phone (Nov 2026)' },
      { value: '18', label: 'public pages' },
      { value: '40', label: 'my merged pull requests' },
    ],
    good: [
      {
        title: 'A panel that explains itself',
        text: 'It opens with three steps, warns about unsaved changes and has a short video for each task. Risky buttons, like deleting a service, are kept out of the way.',
      },
      {
        title: 'Booking inside the site, with a way out',
        text: 'The calendar loads in the page and fills the phone screen. It only loads if the visitor accepts its cookies, and everyone else gets the phone and WhatsApp instead.',
      },
      {
        title: 'A page for each of the salon’s specialties',
        text: 'Plant colour, organic straightening and vegan pedicure each have a page with questions and answers. I wrote only what the salon itself says about them.',
      },
      {
        title: 'Photo upload I did not have to write twice',
        text: 'I reused the one from the Sally Dress panel. The browser shrinks a 6 MB photo to about 300 KB before sending it.',
      },
    ],
    bad: [
      {
        title: 'My first two designs were turned down',
        text: 'I opened with a dark gallery with a paint effect and a magazine with page turns. The client liked neither. I dropped both and started again from one plain white page.',
      },
      {
        title: 'The owner’s sign-in took several tries',
        text: 'The sign-in link worked in my local tests but not in production, where it opened the home page without signing her in. I fixed it in two rounds, in November and December, and then added email and password.',
      },
      {
        title: 'Saving in the panel broke the service pages',
        text: 'Any change made the three service pages return an error. I found it by testing against a local copy of the database and fixed it in the same pull request. Those checks ran only on my machine, so the repository still has no automated tests.',
      },
      {
        title: 'A sleeping database stopped three releases',
        text: 'The database goes to sleep when nothing calls it for some days. Our pages are cached, so visits never reached it, and three December releases failed. I added a small daily job that keeps it awake.',
      },
    ],
  },
  {
    slug: 'amarhte',
    name: 'Amarhte',
    line: 'Website in three languages for a wellbeing studio in Madrid',
    kind: 'client',
    dates: 'Jul 2026 to Oct 2026',
    status: 'Live',
    url: 'https://www.amarhte.com',
    tone: ['#a94f33', '#ffffff'],
    what: 'The website of a wellbeing studio in Madrid that offers emotional support, Reiki, Ayurvedic massage and coaching. It is in Spanish, English and Portuguese. Visitors can choose how they want to feel, take a one-minute breathing pause or do a short quiz, and then book online or write on WhatsApp.',
    why: 'The home page speaks to people who do not know where to start. It helps them find a first step before it asks them to book.',
    part: 'I designed and built it at NexDevp, the studio I co-founded. My co-founder redesigned the section with the four paths and the footer.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'next-intl', 'Cal.com', 'Three.js'],
    numbers: [
      { value: '30', label: 'public pages, 10 in each language' },
      { value: '19', label: 'questions in the Ayurvedic quiz, in all three languages' },
      { value: '116 of 118', label: 'commits made by me, 16 of them from the client’s account' },
    ],
    good: [
      {
        title: 'It guides people before it sells',
        text: 'The home page asks what you would like to give yourself today and offers three cards. Each card shows the treatments that fit and continues in a WhatsApp chat about the one you picked.',
      },
      {
        title: 'A quiz that accepts mixed results',
        text: 'The Ayurvedic quiz can answer with one type, a mix of two or a balance of three. The questions change order each time, and your progress stays saved in the browser.',
      },
      {
        title: 'A page for travellers between flights',
        text: 'The studio is close to Madrid airport, so in October I added a page for people with a long layover. It has its own address and its own text in each language.',
      },
    ],
    bad: [
      {
        title: 'I built a shop and removed it the next day',
        text: 'I added a shop and a cart on July 20 and deleted both on July 21, because the shop repeated the services page. The buttons opened a WhatsApp chat instead.',
      },
      {
        title: 'The booking calendar took too many tries',
        text: 'I linked it to a single appointment type, that link later returned a 404, and the component changed 12 times between August 3 and August 6. Now it opens the full list of services, so one old link cannot break it.',
      },
      {
        title: 'Search basics came late',
        text: 'Until October only three of the eight page types told Google about their other languages, and one page was missing from the sitemap. I moved all of that to one shared file, so new pages get it from the same place.',
      },
      {
        title: 'There are no automated tests',
        text: 'The project has a type check and a linter, but nothing tests the behaviour. The quiz scoring is one small function with clear rules, so tests can start there.',
      },
    ],
  },
  {
    slug: 'perez-rojas',
    name: 'Pérez Rojas Abogados',
    line: 'Bilingual website for a criminal law firm in Madrid',
    kind: 'client',
    dates: 'Sep 2026 to Dec 2026',
    status: 'Live',
    url: 'https://www.perezrojasabogados.com/es',
    tone: ['#0b2a7b', '#ffffff'],
    what: 'The website of a criminal defence firm in Madrid that also works on economic crime and on cases of the European Public Prosecutor’s Office. It has a page for each type of case, a confidential enquiry form, video call booking and an emergency line. The firm writes and publishes its own articles in both languages.',
    why: 'People who look for a criminal lawyer are often in a hurry. They need to see quickly whether the firm takes their kind of case, in Spanish or in English, and how to call.',
    part: 'I designed and built it at NexDevp, the studio I co-founded. The starting structure came from an earlier law firm site by my co-founder.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Supabase', 'next-intl', 'Vitest', 'Resend'],
    numbers: [
      { value: '219', label: 'automated tests: 136 unit and 83 on the running site' },
      { value: '50', label: 'pages about areas of law and types of case, 25 in each language' },
      { value: '71 of 74', label: 'pull requests written by me' },
    ],
    good: [
      {
        title: 'The English side is not a translation',
        text: 'The English home page has a section that the Spanish one does not have. It explains the rights of people who are not from Spain, such as having an interpreter or contact with their consulate.',
      },
      {
        title: 'The tests come from real failures',
        text: 'When something failed without an error, I wrote a test and checked that it failed with the bug back in place. GitHub runs types, linter, tests and build on each pull request.',
      },
      {
        title: 'Half-translated articles cannot go live',
        text: 'Articles are written in the panel in both languages. The database refuses to publish one if the Spanish or the English version is incomplete.',
      },
      {
        title: 'The linter protects the design',
        text: 'Colours, type sizes and buttons come from one set of tokens and recipes. If somebody uses a colour or a type size from outside that set on a public page, the check fails.',
      },
    ],
    bad: [
      {
        title: '68 pages told Google they were copies of the home',
        text: 'Every inner page inherited the official address of the home, and I had only checked the home, where it was right. I found it on the day we opened the site to search engines, fixed it the same day and added 31 checks.',
      },
      {
        title: 'I wrote the tests two weeks late',
        text: 'The project started on September 1 and had no tests until September 14, when some things had already broken without an error, such as the page numbers in the article PDFs. The first run of the new tests found one more mistake.',
      },
      {
        title: 'Finished work stayed offline',
        text: 'The hosting did not publish some of my merges, so two rounds of work were in the main branch but not on the site. I found the cause, and the rule is now written in the project notes.',
      },
      {
        title: 'Some pages were far too long',
        text: 'The practice areas page needed 9.9 screens of scroll on a computer and 13.8 on a phone, partly because I had added video players before any video existed. I removed them and folded the long lists, and it went down to 6.6 and 10.5.',
      },
    ],
  },
  {
    slug: 'cil',
    name: 'Cíl',
    line: 'A free study app for the Cambridge B1, B2 and C1 exams, with AI feedback on writing',
    kind: 'own',
    dates: 'Sep 2026 to Nov 2026',
    status: 'Live',
    url: 'https://cambridge-helper-cumorah.vercel.app',
    code: 'https://github.com/wfmendez/cambridge-helper-cumorah',
    tone: ['#f4b740', '#14193a'],
    what: 'Cíl helps people prepare for the Cambridge B1 Preliminary, B2 First and C1 Advanced exams on Android, Windows and the web. It has practice with explanations, original mock papers, writing tasks with an optional AI review, and full speaking tests. Cíl is Czech for goal, and the app is not connected with Cambridge.',
    why: 'I wanted practice that explains why an answer is right, in an app I could hand to anyone without an account. It began as a side project during my internship at Cumorah Academy.',
    part: 'It is my own project, and I am the only developer. I took the English section out of a private study app I had made, shipped the first version in two days and kept improving it until November. I worked with AI assistants on the code and the exercises.',
    stack: ['Flutter', 'Dart', 'Vercel Functions', 'Node.js', 'Groq', 'Anthropic', 'GitHub Actions'],
    numbers: [
      { value: '304', label: 'questions in 11 mock papers written for the app, for B1 and B2' },
      { value: '192', label: 'practice exercises, each with an explanation' },
      { value: '26', label: 'writing tasks with model answers' },
      { value: '3', label: 'platforms from one codebase' },
    ],
    good: [
      {
        title: 'Every answer comes with a reason',
        text: 'Each question in the original papers and each practice exercise says why the answer is right. The explanations work offline.',
      },
      {
        title: 'The AI has to quote the learner',
        text: 'When the writing review says that a point is covered, it must show the learner’s own words. The server deletes any quote that is not really in the answer.',
      },
      {
        title: 'No account, and the work stays on the device',
        text: 'Goals, scores, recordings and drafts are saved only on the learner’s device. A text leaves it only when the learner asks for an AI review.',
      },
      {
        title: 'Releases that check themselves',
        text: 'The website is updated from the main branch after each change, and installers come only from version tags. The release job refuses an Android file that is not signed properly.',
      },
    ],
    bad: [
      {
        title: 'The first AI review missed the point',
        text: 'In a test I sent an answer about a film to a restaurant task, and the review corrected the English but gave almost no help with the real problem. Now it checks first if the answer does what the task asked, and gives a short plan to get back to it.',
      },
      {
        title: 'Random typing cost two paid AI calls',
        text: 'Text with no meaning passed the word minimum, so the app paid for two calls and then told the learner that the service was down. The server now checks that the text reads as English before it calls a model.',
      },
      {
        title: 'Speaking was wrong for two of the three levels',
        text: 'At first B1 and C1 learners got the B2 photo task, and it had no photos to talk about. I wrote each level again and added photographs, and three weeks later I turned the loose questions into full tests.',
      },
      {
        title: 'The installers are behind the website',
        text: 'The last Android and Windows version is from September 30. The newest B1 papers, the photographs, the full speaking tests and the mode for schools are only on the web, because I have not published a new version since then.',
      },
    ],
  },
  {
    slug: 'nexusdemy',
    name: 'Nexusdemy',
    line: 'Website for an online English academy that offers a free first class',
    kind: 'client',
    dates: 'Oct 2026 to Nov 2026',
    status: 'Live',
    url: 'https://www.nexusdemy.com',
    tone: ['#0e4d64', '#ffffff'],
    what: 'The website of an online academy of English and professional communication for students and young professionals. It explains the levels and the method, has a short level test and leads to a free first class, booked by WhatsApp.',
    why: 'The academy is for people who understand English but freeze when they have to speak. The site speaks to that problem and makes it easy to try one class.',
    part: 'I worked directly with the academy’s founder. I designed and built the first version, and later I did the change of name, the new logo, the first inner pages and the level packages. The student area, the lessons, the legal pages and the current level test came in December and are not my commits.',
    stack: ['Next.js', 'React', 'Three.js', 'JavaScript', 'CSS'],
    numbers: [
      { value: '9', label: 'city skylines drawn in code for the home page' },
      { value: '24', label: 'commits by me, from October 22 to November 26' },
      { value: '8', label: 'pull requests by me, merged by the academy' },
    ],
    good: [
      {
        title: 'One clear action',
        text: 'All the booking buttons open WhatsApp with the message already written. On phones a small booking bar stays at the bottom, and it hides when the section on screen has its own button.',
      },
      {
        title: 'A skyline made of code, not photos',
        text: 'A night panorama passes nine cities, from London to New York, with a greeting over each one. The buildings are shapes generated in the code, so there are no image files to load.',
      },
      {
        title: '3D with a job to do',
        text: 'The method page shows the logo as a 3D ribbon with four lights, one for each step of the method. It stops drawing when it is off screen and moves more slowly for people who ask for less motion.',
      },
    ],
    bad: [
      {
        title: 'The first design lasted nine days',
        text: 'I built the whole landing page and nine days later I replaced it with a new design, which deleted 1,469 lines. I built the new one at a separate address first and then made it the site.',
      },
      {
        title: 'The 3D shapes covered the text on phones',
        text: 'The floating objects of the first design had no free space on tablets and phones and sat on top of the words. I hid them on small screens, and they left the site with the new design.',
      },
      {
        title: 'A change that never reached the site',
        text: 'I pushed a change to a pull request that was already merged, so it stayed outside the main branch. I noticed the next day and sent it again in a new one.',
      },
      {
        title: 'No tests and no linter',
        text: 'I only set up the commands to run and build it. It was a small site when I started, and I did not add basic checks as it grew.',
      },
    ],
  },
  {
    slug: 'astromed',
    name: 'Astromed',
    line: 'A catalogue and order site for a brand of medical uniforms in Venezuela',
    kind: 'client',
    dates: 'Nov 2026 to Dec 2026',
    status: 'Live',
    url: 'https://www.astromed.store',
    tone: ['#d21419', '#ffffff'],
    what: 'A website for a brand of medical uniforms in Venezuela. Customers choose a collection, a model and one size, or put together a custom uniform with different sizes for the top and the trousers. The order goes to the shop over WhatsApp.',
    why: 'The brand takes its orders over WhatsApp and ships to the whole country. It needed a catalogue with models, sizes and prices that ends in that same chat.',
    part: 'I designed and built all of it, through NexDevp, the studio I co-founded. I was the only developer, and I used Claude Code as my coding assistant. The brand manual, the photos, the size tables and the main brand texts come from the client.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    numbers: [
      { value: '31', label: 'uniform models in five collections' },
      { value: '38', label: 'catalogue photos listed for search engines' },
      { value: '12', label: 'my merged pull requests' },
    ],
    good: [
      {
        title: 'The order arrives already written',
        text: 'The customer picks model, size and quantity, and one button opens WhatsApp with the whole order written out. The shop confirms stock and price there. No account is needed, and the order stays in the customer’s browser until it is sent.',
      },
      {
        title: 'Two ways to choose a size',
        text: 'The shop only mixes sizes on custom orders. So each collection page asks for one size, and a separate form asks for one for the top and one for the trousers. Both show the garment’s measurements in centimetres.',
      },
      {
        title: 'One template for the five collections',
        text: 'The client asked for a catalogue by collection. One template fills the five pages from a single content file. Each page has its own models, photos and title for Google, and its own picture when someone shares the link.',
      },
    ],
    bad: [
      {
        title: 'I designed before I had the brand manual',
        text: 'My first version used a red copied from the logo on Instagram and typefaces I had chosen. The client’s manual and catalogues came after it. Four days later I had changed the red, the typefaces, the logo files and the whole catalogue.',
      },
      {
        title: 'Two faults in the move to the client’s account',
        text: 'On the client’s own hosting account, every page returned a 404 until I set the project type in the code. Later the new domain opened, but the links for Google and the share pictures still used the old address. I fixed both the same day.',
      },
      {
        title: 'WhatsApp cut my share pictures',
        text: 'I made share pictures for the home page and each collection, but WhatsApp trims the sides before sending, and it cut the logo and the title. I made them again the same day, with the logo, the name and three models in the centre.',
      },
      {
        title: 'The shop cannot edit the catalogue itself',
        text: 'Models, prices and texts are in the code, so every change needs a new release. The order panel counts pieces but does not add up the price, which the shop confirms in the chat. There are no automated tests either.',
      },
    ],
  },
  {
    slug: 'casitas-cozumel',
    name: 'Casitas Cozumel',
    line: 'A private app to run rental houses: rent, expenses, meters and reports',
    kind: 'client',
    dates: 'Oct 2026 to Dec 2026',
    status: 'Private, for the client’s own use',
    tone: ['#d9f5f2', '#12305c'],
    what: 'Casitas Cozumel keeps the rent, expenses, utility payments and meters of a group of rental houses. For any month or year, it shows which units have paid, what went out and what is left. It works in Spanish and English and installs on the phone.',
    why: 'The records lived in separate Excel files. The owner needed to see, month by month, what was paid and what was still missing.',
    part: 'I designed and built it on my own at NexDevp, the studio I co-founded: the screens, the database, the access rules and the import from Excel. I used Claude Code as my coding assistant.',
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Three.js', 'Vercel'],
    numbers: [
      { value: '3', label: 'Excel files it started from' },
      { value: '3', label: 'user roles, enforced by the database' },
      { value: '11', label: 'design decisions written down' },
      { value: '2', label: 'languages, Spanish and English' },
    ],
    good: [
      {
        title: 'Access and history live in the database',
        text: 'The database decides what each role can read or change, so the screen is not the only guard. It also keeps a log of every change.',
      },
      {
        title: 'The installed app updates itself',
        text: 'Each release reaches the phone with no need to install it again. If someone is in the middle of typing, the app shows a button and waits.',
      },
      {
        title: 'A report that does not mislead',
        text: 'The report compares each period with the one before. A month that is still open is marked as in progress, because comparing it with a full month would look like a big drop.',
      },
    ],
    bad: [
      {
        title: 'I guessed who pays the utilities',
        text: 'I assumed the owner paid every water and electricity bill, so the app counted them all as expenses and the net result looked lower than it was. I should have asked first. Since December the app asks who pays on each payment.',
      },
      {
        title: 'I read a spreadsheet row wrong',
        text: 'The sheet did not say clearly which unit was empty, so I assumed it, and two units got each other’s records. I fixed the data and the import script two days after the first version.',
      },
      {
        title: 'No automated tests yet',
        text: 'I check each change by hand before it goes out. I also wrote type and build checks to run on GitHub, but they have not reached the main branch.',
      },
      {
        title: 'It still needs a connection',
        text: 'With no signal the app opens but shows no data, and a change made at that moment is lost after a warning. A local copy of the data is in the plan, not in the app.',
      },
    ],
  },
  {
    slug: 'entre-fios-e-trilhas',
    name: 'Entre Fios & Trilhas',
    line: 'A website and sign-up system for art and nature group trips in Brazil',
    kind: 'client',
    dates: 'Oct 2026 to Nov 2026',
    status: 'Live',
    url: 'https://www.entrefiosetrilhas.com',
    tone: ['#2c6a4c', '#fbf8e6'],
    what: 'A website in Portuguese for a brand that organises weekend group trips in Brazil. The name means “between threads and trails”, because the trips mix art and craft workshops with nature. Visitors read the plan of the next trip and answer a short questionnaire. A private panel lets the organiser follow each person.',
    why: 'A group trip starts with knowing who wants to come. The form asks about hiking experience, interests, and food or health needs, so the organiser can put the group together and contact each person with the details.',
    part: 'I designed and built it at NexDevp, the studio I co-founded, and I used Claude Code as my coding assistant. I applied the brand’s logo, colours and drawings to the site and the emails. Since November, releases go out through the brand’s own accounts.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Supabase', 'Resend', 'Vercel'],
    numbers: [
      { value: '7', label: 'stages to follow each person, waiting list included' },
      { value: '6', label: 'email templates in the brand’s style' },
      { value: '5', label: 'my merged pull requests' },
    ],
    good: [
      {
        title: 'Each answer becomes a record to follow',
        text: 'I built a private panel with a page for each person: the answers, the stage, the notes and the history. The organiser can also send any of three emails already written, start a WhatsApp chat and download the list for Excel. The sign-in is a link sent by email, without a password.',
      },
      {
        title: 'One failure does not lose an answer',
        text: 'I built the form to save each answer in the database first and then email it to the organiser. If the database fails, the email still carries the full answer. If both fail, the visitor sees a message to try again or use WhatsApp.',
      },
      {
        title: '3D that does not get in the way',
        text: 'The page opens with coloured threads and mushrooms in 3D. That code loads apart from the rest of the page, stops drawing when it is off the screen, and stays still for people who ask their device for less motion.',
      },
    ],
    bad: [
      {
        title: 'My first form only wrote to a log',
        text: 'The first version went online in October with a form that only wrote answers to the server log, which the host deletes within a day. The code to email them was there, but not set up. In November I set up the emails and then added the database.',
      },
      {
        title: 'My first texts talked about museums',
        text: 'I wrote temporary texts about museums and galleries, but the art on these trips is in workshops inside the hotel. Those texts were online for almost four weeks. In November I rewrote the description, the section about art and some options of the form.',
      },
      {
        title: 'My release was blocked',
        text: 'On the brand’s hosting account, only its own members can publish, and I had not checked that. The host blocked a change I sent straight to the main branch. I undid it and sent it again as a pull request, and we have worked that way since.',
      },
      {
        title: 'A new trip still needs a developer',
        text: 'The dates and the plan live in one code file that the pages and the emails share. But the January trip is also written by hand in the form, the panel, one email, the new records and the picture for shared links. There are no automated tests either.',
      },
    ],
  },
  {
    slug: 'estaca-caracas',
    name: 'Estaca Caracas',
    line: 'A website for a group of church congregations in Caracas, with an AI assistant',
    kind: 'community',
    dates: 'Apr 2026 to Dec 2026',
    status: 'Live',
    url: 'https://www.estacacaracas.com',
    tone: ['#a30f2d', '#ffffff'],
    what: 'A site in Spanish for a stake (a group of local congregations) of The Church of Jesus Christ of Latter-day Saints. It started as the page of one conference, became a permanent information site, and since October it announces the stake’s events. An AI assistant answers questions about the events and about what the Church teaches.',
    why: 'People who hear about an event need the time, the place and someone to ask, usually on a phone.',
    part: 'I designed it, wrote it and built it on my own, as a volunteer. I worked with AI assistants on the code.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel Functions', 'Groq', 'Vitest', 'Formspree'],
    numbers: [
      { value: '186', label: 'unique visitors in the first week' },
      { value: '3', label: 'events announced on the same address in 2026' },
      { value: '133', label: 'unit tests written in October' },
      { value: '147', label: 'commits, 146 of them mine' },
    ],
    good: [
      {
        title: 'Online the day I started',
        text: 'The first commit and the first public version are from the same day, April 23. Two days later the site had its own domain.',
      },
      {
        title: 'Tests that read the real page',
        text: 'The tests load the real HTML and scripts, and check that the schedule is the same in the six places where it appears. When I changed one time on purpose, five tests failed. For now I run them by hand, not on every pull request.',
      },
      {
        title: 'One site instead of three',
        text: 'After the May conference I turned the page into a permanent site instead of taking it down. That change removed about 1,700 more lines than it added.',
      },
    ],
    bad: [
      {
        title: 'The assistant broke and I did not notice',
        text: 'Groq retired the model behind the assistant, and the site quietly answered with prepared texts for a time I cannot measure, because the error was not recorded. I moved it to a current model, and now every failure goes to the logs.',
      },
      {
        title: 'The assistant claimed a life it never had',
        text: 'I wanted a warm voice, so my prompt let the AI talk about how faith had changed its life. I corrected it six minutes later, and now it presents beliefs as teachings of the Church and never as its own experience.',
      },
      {
        title: 'A custom cursor that was not worth it',
        text: 'I drew my own mouse cursor and it got stuck on the edge of the map. I fixed it twice in April and removed it in July, because the normal cursor does the job.',
      },
      {
        title: 'The Christmas version skipped my own process',
        text: 'The December version went online straight from my computer, from an old copy of the project without the tests. The site opens and shows the concerts, but that version is still not in the repository, and bringing it back is my job.',
      },
    ],
  },
  {
    slug: 'kenhion-allen',
    name: 'Kenhion Allen',
    line: 'The online shop of a sportswear brand from Maracay, Venezuela',
    kind: 'client',
    dates: 'Aug 2026 to Dec 2026',
    status: 'Live',
    url: 'https://kenhionallen.com',
    code: 'https://github.com/wfmendez/kenhion-allen',
    tone: ['#111111', '#f2c04a'],
    what: 'An online shop for a sportswear brand from Maracay, Venezuela. Customers pick colour and size, get 15% off from six pieces, download a PDF receipt and send the order over WhatsApp. Payment is agreed in the chat.',
    why: 'The brand closes its sales on WhatsApp and has no payment gateway. It needed a catalog and an order form that end in that same chat.',
    part: 'I designed and built it as work of NexDevp, the studio I co-founded. I was the only developer, and I used Claude Code as my coding assistant. The logo, the photos and the main brand texts come from the client.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zod', 'react-pdf', 'Vitest', 'Playwright', 'GitHub Actions'],
    numbers: [
      { value: '0.4 s', label: 'from the tap to the PDF receipt on a slowed-down browser, down from 3.3 s' },
      { value: '256', label: 'unit tests' },
      { value: '119', label: 'browser tests, counted at desktop and phone sizes' },
      { value: '22', label: 'my merged pull requests' },
    ],
    good: [
      {
        title: 'The money rules were tested first',
        text: 'Prices are whole cents and always come from the catalog, never from the saved cart. The wholesale discount was tested before the new site had a single page.',
      },
      {
        title: 'Every change is tested with a full order',
        text: 'Each pull request runs the unit tests, fills in a complete order in a real browser at desktop and phone sizes, and checks accessibility and Lighthouse.',
      },
      {
        title: 'The receipt is ready before the tap',
        text: 'The PDF used to start when the customer asked for it. Now it is made in the background when the confirmation opens. In a test on a slowed-down browser, a tap three seconds later took 0.4 seconds instead of 3.3.',
      },
      {
        title: 'No customer data is stored on a server',
        text: 'Name, ID number and address stay in the browser tab until the customer sends the order over WhatsApp. They are gone from the site when the tab closes.',
      },
    ],
    bad: [
      {
        title: 'The pages kept the old address',
        text: 'The shop moved to its own domain, but the pages kept sending Google and WhatsApp to the old address, which returned a 404. Shared links had no picture. The domain is now fixed in the code, and a production build that points back to the old address fails.',
      },
      {
        title: 'I merged two updates with red checks',
        text: 'Automatic updates brought TypeScript 7 and ESLint 10, and our lint tools supported neither. I merged them anyway and left the main branch red, though the live shop kept working. I went back to the older versions the same day and stopped those updates.',
      },
      {
        title: 'Lighthouse measured the wrong page for weeks',
        text: 'When the catalog changed on October 1, the audited product became a redirect, so no product page was being checked. I found it more than five weeks later, and the fix was merged on November 28. Now a test fails if an audited address redirects.',
      },
      {
        title: 'Orders are not saved in a database',
        text: 'There is no database. An order lives in the WhatsApp chat, and changing a product needs a commit. I kept each of the two behind one piece of code, so a database can come later without touching the pages.',
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find(p => p.slug === slug);
