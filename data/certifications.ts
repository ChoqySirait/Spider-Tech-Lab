import type { CertificationItem } from "@/types/certifications";

/** Ordered list of certification entries displayed on the certifications page. */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 1,
    title: "JavaScript Programming Certification",
    issuer: "Dicoding Indonesia",
    date: "Feb 2026",
    credentialId: "1OP8R6R6VZQK",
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
    title: "Student Leadership Program",
    issuer: "Institut Teknologi Del",
    date: "Oct 2026",
    credentialId: "078.04/ITDel/WR1/Adm/X/26",
    image: "/Sertifikatasuh.jpeg",
    description:
      "A certificate of appreciation for participation in the Student Leadership Program at Institut Teknologi Del, Academic Year 2025/2026.",
    skills: ["Leadership", "Communication", "Adaptability"],
  },
  {
    id: 5,
    title: "Artificial Intelligence & Christian Faith Seminar",
    issuer: "Institut Teknologi Del & PT Epsindo Prima Solusi",
    date: "Nov 2026",
    image: "/Sertifikatepsindo.jpg",
    description:
      "Certificate of participation in the Artificial Intelligence & Christian Faith seminar held on 21 November 2026 at Gedung Serba Guna, Yayasan Del, Laguboti.",
    skills: ["Artificial Intelligence", "Tech Ethics", "Industry Seminar"],
  },
];