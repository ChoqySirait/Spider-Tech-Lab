import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Academic and personal software projects by Choqy Pananda Sirait, including web applications, UI/UX prototypes, and system design work.',
  openGraph: {
    title: 'Portfolio | Choqy Pananda Sirait',
    description:
      'Academic and personal software projects by Choqy Pananda Sirait.',
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
