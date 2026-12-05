'use client';

import { useThemeStore } from '@/app/lib/themeStore';
import { themes } from '@/app/lib/themes';

export default function ThemeSelector() {
  const { currentTheme, setTheme } = useThemeStore();

  return (
    <nav className="fixed top-4 right-4 z-50" aria-label="Portfolio themes">
      <div className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white/95 p-1.5 shadow-lg backdrop-blur">
        {themes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => setTheme(theme.id)}
            aria-pressed={currentTheme.id === theme.id}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
              currentTheme.id === theme.id
                ? 'bg-gray-900 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            title={theme.description}
          >
            {theme.name}
          </button>
        ))}
      </div>
    </nav>
  );
} 