import type { StaticImageData } from 'next/image';
import christmas from '@/assets/projects/estaca-v-christmas.jpg';
import first from '@/assets/projects/estaca-v-first.jpg';
import may from '@/assets/projects/estaca-v-may.jpg';
import november from '@/assets/projects/estaca-v-november.jpg';
import portal from '@/assets/projects/estaca-v-portal.jpg';
import sand from '@/assets/projects/estaca-v-sand.jpg';

export type Version = { date: string; title: string; text: string; image: StaticImageData; alt: string };

// Every design a site has had, for projects that changed face several times.
export const versions: Record<string, { title: string; intro: string; items: Version[] }> = {
  'estaca-caracas': {
    title: 'Six versions of the same address',
    intro:
      'I opened each earlier version again from the project’s history and took these pictures. The last one is the site as it is in December.',
    items: [
      {
        date: 'April 23, morning',
        title: 'The first one',
        text: 'One conference, one page. The title sat in the middle of the painting and covered the faces.',
        image: first,
        alt: 'First version: the conference title in white and gold over a painting of Jesus embracing a woman',
      },
      {
        date: 'April 23, night',
        title: 'The title moves aside',
        text: 'The painting fades into sand and the words get their own space on the right. It lasted less than two hours.',
        image: sand,
        alt: 'Second version: the painting on the left fades into a sand colour, with the title on the right',
      },
      {
        date: 'May 21',
        title: 'Ready for the conference',
        text: 'The whole painting, a scripture beside it and the title below. This is the one people used in May.',
        image: may,
        alt: 'May version: the full painting with a scripture over its dark side and the title underneath',
      },
      {
        date: 'July 20',
        title: 'From event to portal',
        text: 'The conference was over, so the page became a permanent site about the stake, with the same look.',
        image: portal,
        alt: 'July version: the same painting with a shorter scripture and the title "Un lugar para acercarte a Jesucristo"',
      },
      {
        date: 'October 14',
        title: 'Living water',
        text: 'A new conference and a new palette, taken from its flyer: blue, with a wave under the picture.',
        image: november,
        alt: 'October version: Jesus beside a well, in blue tones, with a wave under the picture',
      },
      {
        date: 'December 10',
        title: 'Christmas',
        text: 'Red, a new typeface and a Nativity scene, to announce two concerts.',
        image: christmas,
        alt: 'December version: "Ilumina el Mundo" in white over a red Nativity scene, with the dates of the concerts',
      },
    ],
  },
};
