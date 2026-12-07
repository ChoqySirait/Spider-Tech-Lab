import type { AboutProfile } from '@/types/about';

/** Static profile and education summary displayed on the About page. */
export const ABOUT_PROFILE: AboutProfile = {
  badgeLabel: '- About Me',
  pageTitle: 'Education & Career Focus',
  educationPrefix: 'I am an Information Systems student at ',
  institutionName: 'Del Institute of Technology (IT Del)',
  educationSuffix:
    ' focusing on Data Management, System Analysis, Software Engineering, User Interface/User Experience (UI/UX) Design, and Business Process Analysis.',
  bio: 'Currently a 5th-semester student, I possess a strong curiosity regarding modern technology trends, career exploration, and building impactful digital solutions for society.',
  actions: {
    primary: {
      label: 'View Portfolio',
      href: '/portfolio',
    },
    secondary: {
      label: 'Contact Me',
      href: '/contact',
    },
  },
};
