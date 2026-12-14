import type { AboutProfile, CurrentFocusItem, TechStackCategory } from '@/types/about';
import { createWhatsAppUrl } from '@/lib/contact';

/** Static profile and education summary displayed on the About page. */
export const ABOUT_PROFILE: AboutProfile = {
  badgeLabel: '- About Me',
  pageTitle: 'Education & Career Focus',
  educationPrefix: 'I am an Information Systems student at ',
  institutionName: 'Del Institute of Technology (IT Del)',
  educationSuffix:
    ' interested in web application development, system analysis, and relational database design.',
  bio: 'I am currently in my 5th semester (GPA: 3.42 / 4.00), practicing how to turn system requirements (SyRS) and data models (ERD, DFD) into working web applications with REST APIs and SQL databases.',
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
    category: 'Programming Languages',
    items: ['Golang', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'C'],
  },
  {
    category: 'Frameworks, Databases & Tools',
    items: ['Next.js (React)', 'Tailwind CSS', 'MySQL', 'SQL Server (SSMS)', 'Visual Studio Code', 'Git'],
  },
  {
    category: 'System Analysis & Design',
    items: ['System Requirements Specification (SyRS)', 'BPMN', 'ERD', 'DFD', 'CDM', 'PDM', 'Bizagi', 'Draw.io', 'Figma', 'Canva'],
  },
  {
    category: 'Core Concepts',
    items: ['REST API', 'Object-Oriented Programming (OOP)', 'Relational Database Design', 'CRUD Operations'],
  },
];

/** Current learning and exploration focus areas displayed on the homepage. */
export const CURRENT_FOCUS_ITEMS: CurrentFocusItem[] = [
  {
    title: 'Software Development',
    description:
      'Practicing programming fundamentals, object-oriented programming, and problem-solving through coursework and personal projects.',
  },
  {
    title: 'Web Development',
    description:
      'Building web applications and learning how frontend, backend APIs, authentication, and databases work together.',
  },
  {
    title: 'Cybersecurity & Network Security',
    description:
      'Learning network security fundamentals, traffic analysis, and ways to build safer applications.',
  },
  {
    title: 'System Analysis & Software Quality',
    description:
      'Working with SyRS, BPMN, ERD, and DFD, while learning how software testing helps improve application quality.',
  },
];
