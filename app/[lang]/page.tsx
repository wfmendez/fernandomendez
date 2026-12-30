import type { Lang } from '@/lib/i18n';
import HomePage, { homeMetadata } from '@/views/HomePage';

// Once a day, for the months of experience.
export const revalidate = 86400;

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => homeMetadata((await params).lang as Lang);

export default async function Page({ params }: Props) {
  return <HomePage lang={(await params).lang as Lang} />;
}
