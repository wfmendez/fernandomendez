import type { Metadata, Viewport } from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { SITE_NAME, SITE_TITLE, SITE_URL } from '@/data/site';
import { htmlLang, ogLocale, say, type Lang } from '@/lib/i18n';
import { shareImage } from './share';
import '@/app/globals.css';

// Self-hosted at build time, so the page asks nothing from Google. The mono
// is only for the code in the build logs, so it is not loaded in advance.
const sans = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--ff-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: '400', variable: '--ff-mono', preload: false });

export const rootMetadata = (lang: Lang): Metadata => ({
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  authors: [{ name: SITE_NAME }],
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  icons: {
    icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' },
    apple: { url: '/assets/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: ogLocale[lang], images: [shareImage(lang, say(lang))] },
  twitter: { card: 'summary_large_image', images: [shareImage(lang, say(lang))] },
});

export const rootViewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

// The document around every page. There is one root layout per language, so
// that <html> says the right one.
export default function Root({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={htmlLang[lang]} data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
