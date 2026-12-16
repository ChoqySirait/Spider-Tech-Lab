import { GITHUB_PROFILE_URL, LINKEDIN_PROFILE_URL } from '@/lib/contact';

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    const withProtocol = /^https?:\/\//i.test(vercelProd)
      ? vercelProd
      : `https://${vercelProd}`;
    return withProtocol.replace(/\/+$/, '');
  }

  return 'http://localhost:3000';
}

/** Resolved canonical origin for metadataBase, sitemap, robots, and structured data. */
export const SITE_URL = resolveSiteUrl();

/** Public indexable routes included in sitemap.xml. */
export const SITE_ROUTES = [
  '/',
  '/about',
  '/portfolio',
  '/resume',
  '/certifications',
  '/contact',
] as const;

/** Schema.org Person structured data embedded in the root layout. */
export const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Choqy Pananda Sirait',
  url: SITE_URL,
  jobTitle: 'Information Systems Student',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Del Institute of Technology',
    alternateName: 'Institut Teknologi Del',
  },
  knowsAbout: [
    'Web Development',
    'Software Development',
    'System Analysis',
    'Relational Databases',
    'Cybersecurity',
    'UI/UX Design',
    'Next.js',
    'TypeScript',
    'Golang',
    'Python',
  ],
  sameAs: [GITHUB_PROFILE_URL, LINKEDIN_PROFILE_URL],
} as const;
