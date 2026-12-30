import HomePage, { homeMetadata } from '@/views/HomePage';

// Once a day, for the months of experience.
export const revalidate = 86400;

export const metadata = homeMetadata('en');

export default function Page() {
  return <HomePage lang="en" />;
}
