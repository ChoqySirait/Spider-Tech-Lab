import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Experience & Education',
  description:
    'Leadership, mentoring, and student organization experience of Choqy Pananda Sirait at Institut Teknologi Del, including MPM, Abang Asuh, DELPRO, and Del Data Science Club.',
  openGraph: {
    title: 'Experience & Education | Choqy Pananda Sirait',
    description:
      'Leadership, mentoring, and student organization experience of Choqy Pananda Sirait at Institut Teknologi Del.',
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
