import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ThemePage from '@/app/components/ThemePage';
import { portfolioSections, type PortfolioSection } from '@/app/lib/portfolioSections';

type SectionPageProps = {
  params: Promise<{ section: string }>;
};

const sectionDescriptions: Record<PortfolioSection, string> = {
  about:
    'Learn about Kwaaku Boamah-Powers, a software engineer and computer science graduate working in machine learning and audio processing.',
  experience:
    "Explore Kwaaku Boamah-Powers' software engineering, research, and data engineering experience.",
  skills:
    "Explore Kwaaku Boamah-Powers' skills in frontend and backend development, machine learning, data engineering, and cloud tools.",
  projects:
    'Browse software engineering, data, and machine learning projects by Kwaaku Boamah-Powers.',
  papers:
    'Read research papers on music technology, Carnatic percussion, symbolic-to-audio tools, and computational music datasets.',
  music:
    'Listen to music by Kwaaku Boamah-Powers using the interactive music player.',
  contact:
    'Find contact information for Kwaaku Boamah-Powers.',
};

export function generateStaticParams() {
  return portfolioSections.map(({ id }) => ({ section: id }));
}

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const { section } = await params;
  const portfolioSection = portfolioSections.find(item => item.id === section);

  if (!portfolioSection) return {};

  const title = portfolioSection.label;
  const description = sectionDescriptions[portfolioSection.id];

  return {
    title,
    description,
    alternates: {
      canonical: portfolioSection.href,
    },
    openGraph: {
      title: `${title} | Kwaaku Boamah-Powers`,
      description,
      url: portfolioSection.href,
    },
    twitter: {
      title: `${title} | Kwaaku Boamah-Powers`,
      description,
    },
  };
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { section } = await params;
  const portfolioSection = portfolioSections.find(item => item.id === section);

  if (!portfolioSection) notFound();

  return <ThemePage section={portfolioSection.id} />;
}
