import type { Lang } from '@/lib/i18n';
import ProjectPage, { projectMetadata, projectSlugs } from '@/views/ProjectPage';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = projectSlugs;

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return projectMetadata(lang as Lang, slug);
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  return <ProjectPage lang={lang as Lang} slug={slug} />;
}
