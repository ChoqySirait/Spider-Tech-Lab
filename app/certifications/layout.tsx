import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Certifications',
  description:
    'Programming certificates, student leadership awards, and seminar participation records of Choqy Pananda Sirait.',
  openGraph: {
    title: 'Certifications | Choqy Pananda Sirait',
    description:
      'Programming certificates, student leadership awards, and seminar participation records of Choqy Pananda Sirait.',
  },
};

export default function CertificationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
