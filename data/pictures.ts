import type { StaticImageData } from 'next/image';
import amarhte from '@/assets/projects/cover-amarhte.jpg';
import desligo from '@/assets/projects/cover-desligo.jpg';
import desligoAndroid from '@/assets/projects/desligo-android.png';
import desligoWindows from '@/assets/projects/desligo-windows.png';
import astromed from '@/assets/projects/cover-astromed.jpg';
import fios from '@/assets/projects/cover-entre-fios.jpg';
import estaca from '@/assets/projects/cover-estaca-caracas.jpg';
import kenhion from '@/assets/projects/cover-kenhion-allen.jpg';
import nexusdemy from '@/assets/projects/cover-nexusdemy.jpg';
import rojas from '@/assets/projects/cover-perez-rojas.jpg';
import sally from '@/assets/projects/cover-sally-dress.jpg';
import tina from '@/assets/projects/cover-tina-cabrera.jpg';
import trayecto from '@/assets/projects/cover-trayecto.jpg';
import onspot from '@/assets/projects/onspot-home.jpg';
import rojasAreas from '@/assets/projects/perez-rojas-areas.jpg';
import rojasMobile from '@/assets/projects/perez-rojas-mobile.jpg';
import tinaServices from '@/assets/projects/tina-services.jpg';
import cil from '@/assets/projects/cil-practice.jpg';

export type Picture = { src: StaticImageData; alt: string };
type Shown = Picture & { caption: string };

// The real screens of each project, by slug. `cover` is for the gallery and the
// top of the project's page; `more` goes below it and `after` beside the
// product that came later. Projects without a public
// screen have a drawing (components/ProjectArt.tsx) or show only their name.
export const pictures: Record<string, { cover?: Picture; more?: Shown[]; after?: Shown }> = {
  'collab-map': {
    after: { src: onspot, alt: 'OnSpot home page: "We put brands on the right spot", in white and green on black', caption: 'The public site of OnSpot, which I also built' },
  },
  'sally-dress': { cover: { src: sally, alt: 'A dress page of the Sally Dress shop: photos of a pink dress, sizes and the buy buttons' } },
  trayecto: { cover: { src: trayecto, alt: 'Trayecto home page: "Your future has no borders" beside a globe of dots' } },
  desligo: {
    cover: { src: desligo, alt: 'The end of the Desligo website: "Let\'s go outside, the world is waiting for you" over a green valley with a yellow tree and a lake' },
    more: [
      { src: desligoWindows, alt: 'The pause on Windows: the way out of a cave, the words "Breathe in" and a timer at 59 seconds', caption: 'The pause on Windows: one minute to breathe' },
      { src: desligoAndroid, alt: 'The Android app on day 5: a dark cave with a bright valley at the way out', caption: 'The Android app on day 5' },
    ],
  },
  'tina-cabrera': {
    cover: { src: tina, alt: 'Tina Cabrera home page: the salon behind the title "Tu belleza, en buenas manos"' },
    more: [
      { src: tinaServices, alt: 'The services page: hair, facial and hair removal, each with a photo', caption: 'Services, with a page for each one' },
    ],
  },
  amarhte: { cover: { src: amarhte, alt: 'Amarhte home page: "Empieza por amarhte" beside a photo of the wellness centre' } },
  'perez-rojas': {
    cover: { src: rojas, alt: 'Pérez Rojas Abogados home page, in white and blue, with the button to ask for a confidential consultation' },
    more: [
      { src: rojasAreas, alt: 'The practice areas page, with a menu to jump to each area', caption: 'Practice areas' },
      { src: rojasMobile, alt: 'The home page on a phone', caption: 'The home page on a phone' },
    ],
  },
  cil: { cover: { src: cil, alt: 'Cíl practice screen: grammar topics for the Cambridge B2 exam' } },
  nexusdemy: {
    cover: { src: nexusdemy, alt: 'Nexusdemy home page: "You understand English. Now speak it without freezing."' },
  },
  astromed: { cover: { src: astromed, alt: 'Astromed home page, in red: "Un universo de uniformes médicos para ti" beside five uniforms in different colours' } },
  'entre-fios-e-trilhas': { cover: { src: fios, alt: 'Entre Fios & Trilhas home page: coloured threads and mushrooms in 3D above the name of the brand, beside a drawn trail' } },
  'kenhion-allen': { cover: { src: kenhion, alt: 'Kenhion Allen home page: the slogan "Más allá del límite" in gold beside an athlete on rings' } },
  'estaca-caracas': { cover: { src: estaca, alt: 'Estaca Caracas home page during Christmas, in red, with a Nativity scene and a button to see the concerts' } },
};
