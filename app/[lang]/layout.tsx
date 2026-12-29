import type { ReactNode } from 'react';
import type { Lang } from '@/lib/i18n';
import Root, { rootMetadata, rootViewport } from '@/views/Root';

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

// Every language but English, which has no prefix: /es and /pt.
export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: 'es' }, { lang: 'pt' }];
export const generateMetadata = async ({ params }: Props) => rootMetadata((await params).lang as Lang);
export const viewport = rootViewport;

export default async function Layout({ children, params }: Props) {
  return <Root lang={(await params).lang as Lang}>{children}</Root>;
}
