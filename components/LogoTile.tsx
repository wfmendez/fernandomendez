import Image, { type StaticImageData } from 'next/image';

// The logo of a company or a school. The name is always written next to it, so
// the picture says nothing to a screen reader. Without a logo, some letters.
export default function LogoTile({ logo, letters = 'FM' }: { logo?: StaticImageData; letters?: string }) {
  return (
    <span className="logo-tile" aria-hidden="true">
      {logo ? <Image src={logo} alt="" unoptimized /> : letters}
    </span>
  );
}
