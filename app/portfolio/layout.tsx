import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects & Portfolio',
  description:
    'Featured software engineering, cybersecurity, and UI/UX projects by Choqy Pananda Sirait, including SecurAI, SupplySync, TRIPORIA, and SIFITE.',
  openGraph: {
    title: 'Projects & Portfolio | Choqy Pananda Sirait',
    description:
      'Featured software engineering, cybersecurity, and UI/UX projects by Choqy Pananda Sirait.',
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
