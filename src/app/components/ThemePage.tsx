'use client';

import '@fontsource/fira-code';
import { createElement } from 'react';
import PlainTheme from '@/app/components/PlainTheme';
import ThemeSelector from '@/app/components/ThemeSelector';
import type { PortfolioSection } from '@/app/lib/portfolioSections';
import { useThemeStore } from '@/app/lib/themeStore';

type ThemePageProps = {
  section: PortfolioSection;
};

export default function ThemePage({ section }: ThemePageProps) {
  const { currentTheme } = useThemeStore();

  return (
    <main className="min-h-screen">
      <ThemeSelector />
      {currentTheme.id === 'plain'
        ? <PlainTheme section={section} />
        : createElement(currentTheme.component)}
    </main>
  );
}
