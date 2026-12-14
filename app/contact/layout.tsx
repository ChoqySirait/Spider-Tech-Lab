import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Choqy Pananda Sirait via WhatsApp or email.',
  openGraph: {
    title: 'Contact | Choqy Pananda Sirait',
    description: 'Get in touch with Choqy Pananda Sirait via WhatsApp or email.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
