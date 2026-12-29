import type { CaseStudy } from './cases';

// Told without screenshots or code: the three systems are private.
export const collabMap: CaseStudy = {
  slug: 'collab-map',
  updated: '2026-12-22',
  heading: {
    title: 'How a map became an app',
    intro: 'Written from the history of the three projects. There are no screenshots or code because they are private.',
  },
  weeks: [
    { id: 'first-try', label: 'February: A first try' },
    { id: 'first-map', label: 'April: The first map' },
    { id: 'platform', label: 'June to August: Part of a platform' },
    { id: 'one-map', label: 'September and October: One map' },
    { id: 'spotters', label: 'October to December: Spotters' },
  ],
  entries: [
    {
      date: 'Feb 21 to 24',
      weekId: 'first-try',
      title: 'A map that did not work',
      text: 'Before Collab Map I tried a small React page. It read one Airtable table and coloured the stores by region, but it could only draw the ones that already had coordinates. It did not work, and I left it after four days.',
    },
    {
      date: 'Apr 15',
      weekId: 'first-map',
      title: 'Several brands, no single view',
      text: 'Each brand tracked its visits in its own Airtable base, and managers had no one place to see which stores had been visited. The brands kept working there. The map read every base, matched the records store by store and showed one pin per store.',
    },
    {
      date: 'Apr 17',
      title: 'One routine for thousands of pins',
      text: 'The first map froze the browser, because I had made each store its own React component. I replaced them with one routine that draws the pins directly.',
    },
    {
      date: 'Apr 17',
      title: 'Geocoding that can run twice',
      text: 'Once a day, a scheduled job looks for stores that still have no coordinates and converts a batch of addresses. If it stops halfway or runs again, it only takes the ones still missing. This job went on to the next platform.',
    },
    {
      date: 'Apr 29',
      title: 'An optimizer with no cost per use',
      text: 'The optimizer starts with the nearest neighbour and improves the route with 2-opt, Or-opt and 3-opt, inside the browser and with no paid calls. It measured straight lines and not roads, so it was instant but approximate.',
    },
    {
      date: 'Jun 10',
      weekId: 'platform',
      title: 'The map becomes one tool among many',
      text: 'The code of Collab Map became the base of the studio’s platform. The maps for the reps were then written again, on Mapbox. The territory shapes, the daily address job and the table of visit locations stayed. The old screens were left behind.',
    },
    {
      date: 'Jul 9',
      title: 'Fields by ID, not by name',
      text: 'Three renamed Airtable fields broke the visit forms in one week. The forms started to save with permanent field IDs, which do not change when the name does. A monitor began to compare the fields with the code every six hours.',
    },
    {
      date: 'Aug 11',
      title: 'A planner for the managers',
      text: 'A manager could now build each rep’s day, publish it, and later compare the plan with the real visits on the same map. The order of the stores came from real driving times. A published route kept a version and a reason for each change.',
    },
    {
      date: 'Aug 24',
      title: 'A week that loads in 4.7 seconds',
      text: 'The week view of the planner took about 50 seconds, because it asked for the same data once per day of the week. Now it makes 9 requests and not 70, with the same result.',
    },
    {
      date: 'Sep 17',
      weekId: 'one-map',
      title: 'The right store under the finger',
      text: 'When two pins overlapped, a tap could open the wrong store. My first fix measured metres on the ground, and it failed on the real map, because pins overlap in pixels. So the map began to count the pins under the finger. One opened, two to eight showed a list, and more than eight zoomed in.',
    },
    {
      date: 'October',
      title: 'From four maps to one',
      text: 'In August a rep had four cards that opened a map and no way to know which one to use. I left two. In October they became one territory map for every rep. The team’s own priority gives each store its colour, so the map says what to visit next.',
    },
    {
      date: 'October',
      weekId: 'spotters',
      title: 'A new start, first without maps',
      text: 'OnSpot began as a clean rewrite in its own repository, with 17 written lessons from the old platform. Maps were left out, and the phone app was put off. The first goal was a visit form that works well.',
    },
    {
      date: 'November',
      title: 'A visit that survives a lost signal',
      text: 'The old forms sent one visit as several separate saves, so a lost signal could leave half of it. In Spotters the visit and its photos wait on the phone, and the server saves the whole visit in one step. The app warns a rep who is far from the store, but still lets them send the visit.',
    },
    {
      date: 'December',
      title: 'The map comes back, inside the app',
      text: 'Reps open the web map first every day, so the app had to give them the same picture. I grouped the pins into numbered bubbles, and removed them the same day because they hid the colour of each store. Then management tested the app, and most fixes reached the phones without a new install.',
    },
  ],
};
