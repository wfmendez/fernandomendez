// Jobs that start by themselves, for the home page. Each one belongs to a
// project of data/projects.ts, which gives its name, its colours and its page.
// `art` is a key of components/AutomationScenes.tsx.
export type Automation = {
  slug: string;
  art: string;
  title: string;
  starts: string;
  does: string;
  saves: string;
  proof?: { label: string; url: string };
};

export const automations: Automation[] = [
  {
    slug: 'sally-dress',
    art: 'order',
    title: 'Orders that announce themselves',
    starts: 'A customer orders by mobile wallet or bank transfer, or a card payment is approved.',
    does: 'The shop emails the customer and the owner. It marks a card order as paid only if the amount matches the total. Once a day, the pieces of card orders that nobody paid go back on sale.',
    saves: 'The owner learns of a new order by email, without looking for it in the panel. She still checks wallet payments and transfers herself.',
  },
  {
    slug: 'entre-fios-e-trilhas',
    art: 'answer',
    title: 'Every answer opens a record',
    starts: 'Someone answers the questionnaire for a group trip in Brazil.',
    does: 'The site saves the answers and opens a record for that person. Then it sends two emails, one to the organiser and one to the person who answered.',
    saves: 'Nobody copies answers into a list or writes each first reply.',
  },
  {
    slug: 'kenhion-allen',
    art: 'change',
    title: 'Every change is tested',
    starts: 'I send a change to the shop’s code, or the automatic Monday check finds a newer version of a library it uses.',
    does: 'GitHub runs the tests, fills in a trial order on computer and phone screens, and checks accessibility. I decide what goes live.',
    saves: 'I do not repeat a whole order by hand after each change.',
    proof: { label: 'See the tests on GitHub', url: 'https://github.com/wfmendez/kenhion-allen/actions/workflows/ci.yml' },
  },
];
