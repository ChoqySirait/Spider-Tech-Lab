import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Campus organization, mentoring, and leadership experience of Choqy Pananda Sirait at Institut Teknologi Del.',
  openGraph: {
    title: 'Resume | Choqy Pananda Sirait',
    description:
      'Campus organization, mentoring, and leadership experience of Choqy Pananda Sirait at Institut Teknologi Del.',
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
