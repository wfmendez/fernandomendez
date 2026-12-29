import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Root, { rootMetadata, rootViewport } from '@/views/Root';

export const metadata: Metadata = { ...rootMetadata('en'), title: 'Page not found | Fernando Mendez', robots: { index: false } };
export const viewport: Viewport = rootViewport;

// The address is unknown, so its language is too: this page is in English.
export default function NotFound() {
  return (
    <Root lang="en">
      <Navbar lang="en" path="/" />
      <main className="wrap lost">
        <h1>This page does not exist.</h1>
        <p>The link may be old. <Link href="/#projects">See all the projects</Link> instead.</p>
      </main>
      <Footer lang="en" />
    </Root>
  );
}
