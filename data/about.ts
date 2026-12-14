import type { AboutProfile, CurrentFocusItem, TechStackCategory } from '@/types/about';
import { createWhatsAppUrl } from '@/lib/contact';

/** Static profile and education summary displayed on the About page. */
export const ABOUT_PROFILE: AboutProfile = {
  badgeLabel: '- About Me',
  pageTitle: 'Education & Career Focus',
  educationPrefix: 'I am an Information Systems student at ',
  institutionName: 'Del Institute of Technology (IT Del)',
  educationSuffix:
    ' focusing on fullstack web development, systems analysis, and relational database design.',
  bio: 'Currently a 5th-semester Bachelor of Information Systems student (GPA: 3.42 / 4.00), accustomed to translating system requirements (SyRS) and data models (ERD, DFD) into structured web applications with REST API integration and SQL-based CRUD operations.',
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
      'Strengthening programming fundamentals, object-oriented design, problem-solving, and maintainable application development.',
  },
  {
    title: 'Web Development',
    description:
      'Building responsive web applications and exploring how frontend, backend APIs, authentication, and databases work together.',
  },
  {
    title: 'Cybersecurity & Network Security',
    description:
      'Exploring security fundamentals, network traffic analysis, threat awareness, and secure application practices.',
  },
  {
    title: 'System Analysis & Software Quality',
    description:
      'Translating requirements into SyRS, BPMN, ERD, and DFD models, while learning how testing improves software quality.',
  },
];
