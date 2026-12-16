import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Campus organization, mentoring, and leadership experience of Choqy Pananda Sirait at Del Institute of Technology.',
  openGraph: {
    title: 'Resume | Choqy Pananda Sirait',
    description:
      'Campus organization, mentoring, and leadership experience of Choqy Pananda Sirait at Del Institute of Technology.',
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
