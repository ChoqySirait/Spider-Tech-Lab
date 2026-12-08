import type { CertificationItem } from "@/types/certifications";

/** Ordered list of certification entries displayed on the certifications page. */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 1,
    title: "JavaScript Programming Certification",
    issuer: "Dicoding Indonesia",
    date: "Feb 2026",
    credentialId: "DICODING-JS-2026",
    description:
      "Validated proficiency in core JavaScript ES6+, asynchronous programming, object-oriented principles, and clean code standards.",
    skills: ["JavaScript ES6+", "Async/Await", "OOP", "Data Structures"],
    verifyUrl: "https://www.dicoding.com/certificates/1OP8R6R6VZQK",
  },
  {
    id: 2,
    title: "Advanced SQL & Database Security",
    issuer: "Del Institute of Technology (Academic Lab)",
    date: "Sep 2026",
    credentialId: "ITDEL-SQL-2026",
    description:
      "Demonstrated advanced mastery in SQL Server triggers, stored procedures, JSON snapshots, and transactional database integrity.",
    skills: [
      "SQL Server",
      "Database Triggers",
      "Stored Procedures",
      "Data Security",
    ],
  },
  {
    id: 3,
    title: "Network Packet Inspection & Analysis",
    issuer: "Cybersecurity Practical Course",
    date: "May 2026",
    credentialId: "CYBER-WIRE-2026",
    description:
      "Hands-on analysis of network traffic, HTTP/TCP protocol inspection, malware traffic triage, and Wireshark forensic packet capturing.",
    skills: [
      "Wireshark",
      "Packet Analysis",
      "HTTP/TCP Protocols",
      "Traffic Forensics",
    ],
  },

  {
    id: 4,
    title: "Student Mentor – Abang Asuh Program",
    issuer: "Institut Teknologi Del",
    date: "June 2026",
    credentialId: "ITDEL-AA-2026",
    image: "/Sertifikatasuh.jpeg",
    description:
      "Mentored first-year students across academic and non-academic aspects over two semesters (August 2025 – June 2026), guiding their adaptation to university life.",
    skills: ["Mentoring", "Leadership", "Communication", "Adaptability"],
  },
];
