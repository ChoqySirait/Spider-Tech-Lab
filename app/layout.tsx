import type { Metadata } from 'next';
import './globals.css';
import ClientShell from './components/ClientShell';
import { ThemeProvider } from './context/ThemeContext';
import { PERSON_JSON_LD, SITE_URL } from '@/lib/site';

const SITE_TITLE = 'Choqy Pananda Sirait | Portfolio';
const SITE_DESCRIPTION =
  'Personal portfolio of Choqy Pananda Sirait, an Information Systems student at Del Institute of Technology, featuring web and software projects, coursework, and campus experience.';
const THEME_INIT_SCRIPT =
  "(function(){try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}})()";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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
    'Del Institute of Technology',
    'Institut Teknologi Del',
    'Next.js',
    'Software Development',
    'Web Development',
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
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(PERSON_JSON_LD).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body className="bg-[#F8F9FA] dark:bg-[#090D1A] text-slate-800 dark:text-slate-100 font-sans antialiased selection:bg-rose-600 selection:text-white flex flex-col min-h-screen bg-web-grid relative transition-colors duration-300">
        <ThemeProvider>
          <ClientShell>{children}</ClientShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
