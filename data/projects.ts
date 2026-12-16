import type { ProjectCategoryFilter, ProjectItem } from "@/types/portfolio";

/** Ordered category filter options for the portfolio page. */
export const PROJECT_CATEGORIES: ProjectCategoryFilter[] = [
  "All",
  "Cybersecurity & AI",
  "UI/UX & Product Design",
  "Fullstack & Systems",
];

/** Ordered list of featured portfolio projects displayed on the portfolio page. */
export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title:
      "SecurAI — Intelligent SOC L1 Incident Triage & Threat Intelligence Assistant",
    category: "Cybersecurity & AI",
    description:
      "AI-powered cybersecurity assistant using Hybrid Engine (Local Heuristic + Gemini AI) for URL triage and threat analysis.",
    fullDetail:
      "An intelligent security assistant built for SOC Level 1 incident triage. Combines Anti-SSRF inspection, incognito screenshot OCR, and LLM reasoning to analyze phishing links, trojan APKs, and malicious domains while mapping tactics directly to the MITRE ATT&CK framework.",
    impact:
      "Automates level-1 threat triage, URL defanging, and incident report generation, reducing analysis time while accurately distinguishing benign piracy from active malicious intents.",
    image: "/SecurAI.png",
    tags: ["FastAPI", "Python", "Gemini AI", "Cybersecurity", "MITRE ATT&CK"],
    linkType: "github",
    githubUrl: "https://github.com/ChoqySirait/Chatbot",
  },
  {
    id: 2,
    title: "MSME Parcel Pickup Management System",
    category: "UI/UX & Product Design",
    description:
      "Integrated Web/Mobile package logging and retrieval application.",
    fullDetail:
      "Specially designed to streamline MSME operations in managing inbound and outbound package flows. Features real-time recording, pickup identity verification, and automated daily transaction activity reports.",
    impact:
      "Reduced package pickup verification time by up to 50% and significantly minimized inventory data errors.",
    image: "/ProjekUMKN.png",
    tags: ["Figma", "UI/UX", "System Design"],
    linkType: "figma",
    figmaUrl:
      "https://www.figma.com/design/jcpu2VvqOW6k8LJdFMYNn8/ANAPRANCIS-A?node-id=0-1&t=R8MBUf5nc0j9vZYJ-1",
  },
  {
    id: 3,
    title: "Travel & Hotel Guide Prototype (TRIPORIA)",
    category: "UI/UX & Product Design",
    description:
      "Web interface and booking design prototype for Samosir & Lake Toba tour packages.",
    fullDetail:
      "Triporia is a travel application prototype focusing on helping tourists seamlessly explore Samosir and Lake Toba. Features a modern layout for booking hotels, local tour guides, and intuitive destination navigation.",
    impact:
      "Increased user usability testing score up to 85% through a user-friendly layout and centralized travel information, while enhancing business strategy for local tourism operators.",
    image: "/ProjekTriporia.png",
    tags: ["Figma", "UI/UX", "User Research"],
    linkType: "figma",
    figmaUrl:
      "https://www.figma.com/design/sk3lf3VuJE0mLsAoBTPcFp/KEL-2?node-id=0-1&t=4PAzCGVIItE9ahzP-1",
  },
  {
    id: 4,
    title: "Nakama Interactive To-Do List",
    category: "Fullstack & Systems",
    description:
      "Lightweight web-based daily task management featuring local filtering.",
    fullDetail:
      "A responsive productivity app built with Vanilla JS and LocalStorage, ensuring tasks remain saved even after closing the browser. Includes categories and progress filtering.",
    impact:
      "Provides zero-latency task management with 100% secure local browser data persistence. Simple yet highly impactful.",
    image: "/to-do-list.png",
    tags: ["HTML5", "JavaScript", "CSS3"],
    linkType: "github",
    githubUrl: "https://github.com/ChoqySirait/Nakama-To-Do-Listt",
  },
  {
    id: 5,
    title: "SupplySync — Enterprise Warehouse Management System",
    category: "Fullstack & Systems",
    description:
      "(In Progress) Enterprise warehouse system featuring Auto-FIFO Engine, batch tracking, and real-time transaction audit logs.",
    fullDetail:
      "An industrial-grade warehouse management app optimizing inventory rotation via database-isolated Auto-FIFO (First-In, First-Out) logic. Features stock batch expiration tracking, inbound/outbound item modules, automated Audit Trails for fraud prevention, and CSV export capabilities.",
    impact:
      "Prevents losses from expired inventory, increases physical stock accuracy to 100%, and accelerates warehouse audit reporting.",
    image: "/MMSM.png",
    tags: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Tailwind CSS",
      "REST API",
      "FIFO Engine",
    ],
    linkType: "github",
    githubUrl:
      "https://github.com/ChoqySirait/SupplySync-Mini-Warehouse-Management-System",
  },
  {
    id: 6,
    title: "SIFITE — Sistem Informasi Arsip Berkas Digital FITE",
    category: "Fullstack & Systems",
    description:
      "A centralized digital archive management system for FITE, supporting academic and operational documents through role-based access, public document verification, and document retention.",
    fullDetail:
      "SIFITE is a collaborative web development and application testing course project at Del Institute of Technology. The system centralizes digital document management for the Informatics, Information Systems, and Electrical Engineering study programs. It supports document uploads, role-based access across six user roles, public document verification, document searching, and scheduled retention management. The project was developed collaboratively, with responsibilities shared evenly among team members across coding, documentation, and testing.",
    impact:
      "Provides a centralized approach to managing academic and operational documents, with controlled access, public-document verification, and document retention policies. Automated testing scenarios are documented for important application workflows.",
    image: "/SIFITE.png",
    tags: [
      "Go",
      "Next.js 14",
      "TypeScript",
      "MySQL 8",
      "Google Cloud Storage",
      "JWT",
      "Playwright",
      "GitHub Actions",
    ],
    linkType: "github",
    githubUrl:
      "https://github.com/ImmanuelTambunan/Sistem-Manejemen-File-FITE/tree/feat/testing-ci",
  },
];
