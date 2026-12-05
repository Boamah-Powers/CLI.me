import { notFound } from 'next/navigation';
import ThemePage from '@/app/components/ThemePage';
import { portfolioSections } from '@/app/lib/portfolioSections';

type SectionPageProps = {
  params: Promise<{ section: string }>;
};

export function generateStaticParams() {
  return portfolioSections.map(({ id }) => ({ section: id }));
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { section } = await params;
  const portfolioSection = portfolioSections.find(item => item.id === section);

  if (!portfolioSection) notFound();

  return <ThemePage section={portfolioSection.id} />;
}
