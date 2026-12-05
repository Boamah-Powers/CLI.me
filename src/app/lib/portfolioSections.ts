export const portfolioSections = [
  { id: 'about', label: 'About', href: '/' },
  { id: 'experience', label: 'Experience', href: '/experience' },
  { id: 'skills', label: 'Skills', href: '/skills' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'papers', label: 'Papers', href: '/papers' },
  { id: 'music', label: 'Music', href: '/music' },
  { id: 'contact', label: 'Contact', href: '/contact' }
] as const;

export type PortfolioSection = (typeof portfolioSections)[number]['id'];
