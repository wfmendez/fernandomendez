import type { Scene } from './scenes';

// The systems that cannot be recorded are drawn. `art` is a key of
// components/PrivateScenes.tsx.
export const drawnScenes: Record<string, Scene[]> = {
  'collab-map': [
    {
      art: 'collab-one-map',
      title: 'One pin for each store',
      text: 'The same store can be in the lists of two brands. Both rows end in one pin, so a manager looks in one place.',
    },
    {
      art: 'collab-day-route',
      title: 'An order for the day',
      text: 'The stops of a day come in no special order. The planner numbers them again to save driving time.',
    },
    {
      art: 'collab-waiting-visit',
      title: 'A visit that waits for signal',
      text: 'A rep can finish a visit in a store without signal, and Spotters sends it later with its photos. So far I have tested this in airplane mode.',
    },
    {
      art: 'collab-first-map',
      title: 'Where it started',
      text: 'In February I tried a small map that had no place for a store without coordinates, and I left it after four days. From April, Collab Map looked them up by address, once a day.',
    },
  ],
  'sce-core': [
    {
      art: 'sce-one-path',
      title: 'No shortcut to paid',
      text: 'If someone tries to mark a draft as paid, the server refuses it. A manager has to approve the budget first.',
    },
    {
      art: 'sce-private-margin',
      title: 'The margin stays private',
      text: 'A manager and a worker open the same budget. The database sends the margin only to people who may see it.',
    },
  ],
  'casitas-cozumel': [
    {
      art: 'casitas-who-paid',
      title: 'It asks before it counts',
      text: 'Sometimes the owner pays a water or power bill, and sometimes the tenant does. The app asks each time, and only the owner’s bills count as expenses.',
    },
    {
      art: 'casitas-open-month',
      title: 'An open month says so',
      text: 'Halfway through a month the rent looks low, because part of it has not come in yet. The report marks that month as in progress.',
    },
  ],
};
