import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Certifications & Recognition',
  description:
    'Verified programming credentials, leadership certificates, and seminar participation records of Choqy Pananda Sirait.',
  openGraph: {
    title: 'Certifications & Recognition | Choqy Pananda Sirait',
    description:
      'Verified programming credentials, leadership certificates, and seminar participation records of Choqy Pananda Sirait.',
  },
};

export default function CertificationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
