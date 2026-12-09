import type { AboutProfile, TechStackCategory } from '@/types/about';
import { createWhatsAppUrl } from '@/lib/contact';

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
      href: createWhatsAppUrl(),
      isExternal: true,
    },
  },
};

/** Ordered technical skill and tool categories displayed on the About page. */
export const TECH_STACKS: TechStackCategory[] = [
  {
    category: 'Programming & Web',
    items: ['Java', 'C', 'JavaScript', 'HTML5', 'CSS3', 'Next.js', 'React', 'Tailwind CSS', 'Node'],
  },
  {
    category: 'Design & Prototyping',
    items: ['Figma', 'UI/UX Design', 'Wireframing', 'User Research', 'Bizagi', 'Adobe', 'Capcut'],
  },
  {
    category: 'Core Competencies',
    items: ['System Analysis', 'Database Management', 'Front-End', 'BPMN'],
  },
];
