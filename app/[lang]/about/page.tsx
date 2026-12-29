import type { Lang } from '@/lib/i18n';
import AboutPage, { aboutMetadata } from '@/views/AboutPage';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => aboutMetadata((await params).lang as Lang);

export default async function Page({ params }: Props) {
  return <AboutPage lang={(await params).lang as Lang} />;
}
