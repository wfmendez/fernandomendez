import type { ClipFile } from '@/components/Clip';

// What each product does, shown in short recordings of its public site. The
// files are in public/clips: a webm, an mp4 and a first picture for each name.
export type Scene = { title: string; text: string } & ({ clip: ClipFile; art?: undefined } | { art: string; clip?: undefined });

export const scenes: Record<string, { hero?: ClipFile; list: Scene[] }> = {
  'sally-dress': {
    hero: { name: 'sally-home', width: 1040, height: 650, alt: 'Recording: the home page of the Sally Dress shop, from the summer collection to the newest dresses' },
    list: [
      {
        title: 'Every size has its own stock',
        text: 'The customer picks a size, sees when only a few are left, and the bag opens with how much is left for free shipping.',
        clip: { name: 'sally-buy', width: 1200, height: 750, alt: 'Recording: size M of a pink dress is chosen and added to the bag' },
      },
      {
        title: 'The whole shop on a phone',
        text: 'Each piece shows its colours and sizes before you open it.',
        clip: { name: 'sally-phone', width: 390, height: 780, alt: 'Recording: scrolling the catalogue on a phone and opening a dress' },
      },
    ],
  },
  'trayecto': {
    hero: { name: 'trayecto-hero', width: 1040, height: 650, alt: 'Recording: the home page of Trayecto beside a turning globe changes from English to Spanish, to Portuguese and back to English' },
    list: [
      {
        title: 'Forty questions, then an answer',
        text: 'The last answer opens a profile at once, with the person’s strengths and the remote roles that suit them.',
        clip: { name: 'trayecto-test', width: 1200, height: 750, alt: 'Recording: the last two questions of the personality test are answered and the result appears, with scores, strengths and remote roles' },
      },
      {
        title: 'Ten stops, any starting point',
        text: 'The map has four regions: start, know yourself, plan and apply. The order is only a suggestion, so people can begin where they already are.',
        clip: { name: 'trayecto-map', width: 390, height: 780, alt: 'Recording: a phone moves down the map of Trayecto and stops at each region, from the start to interviews and offer' },
      },
    ],
  },
  'tina-cabrera': {
    hero: { name: 'tina-cabrera-hero', width: 1040, height: 650, alt: 'Recording: the home page of the Tina Cabrera salon, from the first screen to the services and the photos of the salon' },
    list: [
      {
        title: 'Answers before the visit',
        text: 'Someone who has never tried plant colour opens its page, sees what it is and reads how the tone is chosen, all before booking.',
        clip: { name: 'tina-cabrera-specialities', width: 1200, height: 750, alt: 'Recording: the plant colour card is opened and one of the common questions on its page unfolds' },
      },
      {
        title: 'The next step stays in reach',
        text: 'On a phone, booking, calling and WhatsApp stay at the bottom of the screen while people look through the salon’s own work.',
        clip: { name: 'tina-cabrera-phone', width: 390, height: 700, alt: 'Recording: scrolling four hair colour and straightening results on a phone, with the booking bar always at the bottom' },
      },
    ],
  },
  'amarhte': {
    hero: { name: 'amarhte-hero', width: 1040, height: 650, alt: 'Recording: the Amarhte home page, then the breathing pause starts and its circle grows with the inhale' },
    list: [
      {
        title: 'Start from how you feel',
        text: 'The card for calm opens three sessions, each with its length and price. Nobody needs to know the names of the therapies first.',
        clip: { name: 'amarhte-feel', width: 1200, height: 750, alt: 'Recording: the calm card is opened and one of its three sessions is chosen' },
      },
      {
        title: 'Switch language, keep your answer',
        text: 'The quiz changes from English to Spanish to Portuguese without starting again. The visitor stays on the same question, with the chosen answer still marked.',
        clip: { name: 'amarhte-languages', width: 1200, height: 750, alt: 'Recording: an answer is chosen in the quiz and stays marked while the page changes from English to Spanish and then to Portuguese' },
      },
      {
        title: 'Is there time between flights?',
        text: 'The page for travellers shows how long a treatment takes and how many minutes away the airport is by car, so they can check if it fits.',
        clip: { name: 'amarhte-layover', width: 390, height: 720, alt: 'Recording: the page for Madrid layovers on a phone, from the first screen to a treatment and the drive from the airport' },
      },
    ],
  },
  'perez-rojas': {
    hero: { name: 'perez-rojas-hero', width: 1040, height: 650, alt: 'Recording: the home page of Pérez Rojas Abogados, from the first screen to its three areas of law' },
    list: [
      {
        title: 'Each right in two lines',
        text: 'The family of someone detained in Spain can open a right, read it in two lines of English and see the law it comes from.',
        clip: { name: 'perez-rojas-english', width: 1200, height: 750, alt: 'Recording: on the English home page, the right to contact a consulate opens with a short answer and its legal source' },
      },
      {
        title: 'From worry to the right page',
        text: 'Offences sit in groups with plain names. Two taps lead to the page about one of them, and the call button never leaves the screen.',
        clip: { name: 'perez-rojas-phone', width: 390, height: 680, alt: 'Recording: on a phone, a group of offences is opened and one tap leads to the page about theft' },
      },
    ],
  },
  desligo: {
    hero: { name: 'desligo-hero', width: 1040, height: 650, alt: 'Recording: the first panel of the Desligo website, where a green valley changes to a beach and then to Machu Picchu', edge: true },
    list: [
      {
        title: 'Each day is closer to the way out',
        text: 'The app opens inside a cave. On day 1 the way out is a small light, and on day 30 the person is outside. I made the drawings with code.',
        clip: { name: 'desligo-days', width: 1200, height: 750, alt: 'Animation: the same cave on days 1, 10, 20 and 30, with a way out that grows until the whole valley is seen' },
      },
      {
        title: 'The website also says what the app does not do',
        text: 'In the list of the Android app, a cross marks each thing it does not do. People know it before they pay.',
        clip: { name: 'desligo-phone', width: 390, height: 780, alt: 'Recording: on a phone, the list of what the Android app does and does not do, then the Windows app above it, and back again' },
      },
    ],
  },
  'cil': {
    hero: { name: 'cil-hero', width: 1040, height: 650, alt: 'Recording: a grammar topic is opened in Cíl, a wrong answer is checked, and the app shows the right one and explains the mistake' },
    list: [
      {
        title: 'Full speaking tests, with a clock',
        text: 'One button changes all four parts of the test: the questions, the photographs, the shared task and the discussion. Each part shows its own time.',
        clip: { name: 'cil-speaking', width: 1200, height: 750, alt: 'Recording: the Another test button changes the questions and photographs of a speaking test, and the page moves down to parts 3 and 4' },
      },
      {
        title: 'The exam decides the writing tasks',
        text: 'Choosing B1, B2 or C1 changes the type of text, the word limit and the time, so people practise for the exam they will take.',
        clip: { name: 'cil-goal', width: 390, height: 780, alt: 'Recording: on a phone, the goal changes from B2 to B1, to C1 and back to B2, and the writing tasks change each time' },
      },
    ],
  },
  'nexusdemy': {
    hero: { name: 'nexusdemy-hero', width: 1040, height: 650, alt: 'Recording: the home page of Nexusdemy moves from its opening message, past a promise that lights up word by word, to a night skyline with Paris and Rome' },
    list: [
      {
        title: 'The loop answers the pointer',
        text: 'Point at Learn, Practice, Feedback or Apply, and that light grows on the 3D loop while the other three fade.',
        clip: { name: 'nexusdemy-method', width: 1200, height: 750, alt: 'Recording: the pointer passes over the four steps of the method, and the light of each step grows on a turning 3D loop' },
      },
      {
        title: 'Words light up as you scroll',
        text: 'The academy’s promise goes from pale to full colour, word by word, as the page moves, so each visitor reads it at their own pace.',
        clip: { name: 'nexusdemy-phone', width: 390, height: 780, alt: 'Recording: on a phone, the page moves up and down again, and the words of the academy’s promise turn pale and then dark one by one' },
      },
    ],
  },
  'astromed': {
    hero: { name: 'astromed-hero', width: 1040, height: 650, alt: 'Recording: the Astromed home page scrolls to its five collections, and the Venezuela collection opens' },
    list: [
      {
        title: 'The drawing follows each choice',
        text: 'On a custom uniform, the customer tries two colours, then picks M for the top and L for the trousers. Each size puts its measurements on the drawing.',
        clip: { name: 'astromed-custom', width: 1200, height: 750, alt: 'Recording: the drawing of a uniform changes colour twice, then shows the measurements of a size M top and size L trousers' },
      },
      {
        title: 'From a photo to an order',
        text: 'On a phone, four taps go from a photo to the order: the model, the size, the add button and the panel where the order waits.',
        clip: { name: 'astromed-phone', width: 390, height: 780, alt: 'Recording: on a phone, a blue uniform in size M is added to the order, and the order panel opens' },
      },
    ],
  },
  'entre-fios-e-trilhas': {
    hero: { name: 'entre-fios-hero', width: 1040, height: 650, alt: 'Recording: coloured 3D threads and mushrooms move above the name of the brand, then the page scrolls to two cards, one for threads and one for trails' },
    list: [
      {
        title: 'Three days, three cards',
        text: 'The section for the January 2027 trip opens with the hotel, the dates and the activities. Then each day of the trip has its own card, with what happens and when.',
        clip: { name: 'entre-fios-trip', width: 1200, height: 750, alt: 'Recording: the section of the next trip, on the home page, scrolls from the hotel, the dates and the activities to the photos and the plan for Friday, Saturday and Sunday' },
      },
      {
        title: 'Answers with one tap',
        text: 'On a phone, the options are wide cards that turn pink when marked. Four taps give a hiking level, two interests and a yes to the January trip.',
        clip: { name: 'entre-fios-phone', width: 390, height: 780, alt: 'Recording: on a phone, four options of the questionnaire are marked one by one and turn pink' },
      },
    ],
  },
  'estaca-caracas': {
    hero: { name: 'estaca-caracas-hero', width: 1040, height: 650, alt: 'Recording: the Christmas page goes from the Nativity scene to the first concert, and the invitation opens in full' },
    list: [
      {
        title: 'Straight to the chapel',
        text: 'The button beside the concert picture goes to the chapel: a photo of the building, its address and the times of both concerts.',
        clip: { name: 'estaca-caracas-chapel', width: 1200, height: 750, alt: 'Recording: a button beside a picture of an orchestra is clicked, and the page goes down to a photo of the chapel with its address' },
      },
      {
        title: 'Five questions, ready to tap',
        text: 'On a phone, one tap opens the assistant over the invitation. Its first questions are already written, so a visitor can ask without typing.',
        clip: { name: 'estaca-caracas-phone', width: 390, height: 780, alt: 'Recording: on a phone, the page scrolls to the concert invitation, and the assistant opens with its suggested questions' },
      },
    ],
  },
  'kenhion-allen': {
    hero: { name: 'kenhion-allen-hero', width: 1040, height: 650, alt: 'Recording: the Kenhion Allen home page scrolls to three green pieces, and pointing at each one swaps it for a photo of an athlete' },
    list: [
      {
        title: 'The photo follows the colour',
        text: 'One click on black or white changes the main photo, so the customer sees the shorts in that colour before choosing a size.',
        clip: { name: 'kenhion-allen-colours', width: 1200, height: 750, alt: 'Recording: the photo of green shorts changes to black and then to white as each colour is clicked, and size L is chosen' },
      },
      {
        title: 'The sixth piece changes the price',
        text: 'With five pieces, the basket says that one more brings the 15% discount. The customer adds it, and six pairs cost $2.44 more than five did.',
        clip: { name: 'kenhion-allen-phone', width: 390, height: 780, alt: 'Recording: on a phone, five pairs of shorts go into the basket, a sixth is added, and the 15% discount appears in the total' },
      },
    ],
  },
  'onspot': {
    hero: { name: 'onspot-site', width: 1040, height: 650, alt: 'Recording: the public OnSpot site, from a green 3D mark to the map of nine Florida cities' },
    list: [],
  },
};
