import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Me',
  description:
    'Connect directly with Choqy Pananda Sirait via WhatsApp or email for software development, systems analysis, and project collaboration.',
  openGraph: {
    title: 'Contact Me | Choqy Pananda Sirait',
    description:
      'Connect directly with Choqy Pananda Sirait via WhatsApp or email for project collaboration.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
