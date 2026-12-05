import type { Metadata } from 'next';
import ThemePage from '@/app/components/ThemePage';

export const metadata: Metadata = {
  title: { absolute: 'Kwaaku Boamah-Powers | Software Engineer & Research Assistant' },
  description:
    'Learn about Kwaaku Boamah-Powers, a software engineer and computer science graduate working in machine learning, audio processing, and data engineering.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Kwaaku Boamah-Powers | Software Engineer & Research Assistant',
    description:
      'Learn about Kwaaku Boamah-Powers and his work in software engineering, machine learning, and music technology.',
    url: '/',
  },
};

export default function Home() {
  return <ThemePage section="about" />;
}
