import type { ReactNode } from 'react';
import Root, { rootMetadata, rootViewport } from '@/views/Root';

export const metadata = rootMetadata('en');
export const viewport = rootViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <Root lang="en">{children}</Root>;
}
