import type { Metadata } from 'next';
import './globals.css';
import ClientShell from './components/ClientShell';
import { ThemeProvider } from './context/ThemeContext';

const SITE_TITLE = 'Spider-Tech Lab | Choqy Pananda Sirait';
const SITE_DESCRIPTION =
  'Explore the personal portfolio of Choqy Pananda Sirait, featuring fullstack web development projects, systems analysis, academic experience, and verified credentials.';

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: '%s | Choqy Pananda Sirait',
  },
  description: SITE_DESCRIPTION,
  applicationName: 'Spider-Tech Lab',
  authors: [{ name: 'Choqy Pananda Sirait', url: 'https://github.com/ChoqySirait' }],
  creator: 'Choqy Pananda Sirait',
  keywords: [
    'Choqy Pananda Sirait',
    'Spider-Tech Lab',
    'Portfolio',
    'Information Systems',
    'Institut Teknologi Del',
    'Next.js',
    'Fullstack Developer',
    'System Analysis',
  ],
  icons: {
    icon: '/icon.jpg',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'Spider-Tech Lab',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#F8F9FA] dark:bg-[#090D1A] text-slate-800 dark:text-slate-100 font-sans antialiased selection:bg-rose-600 selection:text-white flex flex-col min-h-screen bg-web-grid relative transition-colors duration-300">
        <ThemeProvider>
          <ClientShell>{children}</ClientShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
