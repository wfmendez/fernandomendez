import ProjectPage, { projectMetadata, projectSlugs } from '@/views/ProjectPage';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = projectSlugs;
export const generateMetadata = async ({ params }: Props) => projectMetadata('en', (await params).slug);

export default async function Page({ params }: Props) {
  return <ProjectPage lang="en" slug={(await params).slug} />;
}
