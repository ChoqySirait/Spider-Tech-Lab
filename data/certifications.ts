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
    id: 4,
    title: "Student Leadership Program",
    issuer: "Del Institute of Technology",
    date: "Oct 2026",
    credentialId: "078.04/ITDel/WR1/Adm/X/26",
    image: "/Sertifikatasuh.jpeg",
    description:
      "A certificate of appreciation for participation in the Student Leadership Program at Del Institute of Technology, Academic Year 2025/2026.",
    skills: ["Leadership", "Communication", "Adaptability"],
  },
  {
    id: 5,
    title: "Artificial Intelligence & Christian Faith Seminar",
    issuer: "Del Institute of Technology & PT Epsindo Prima Solusi",
    date: "Nov 2026",
    image: "/Sertifikatepsindo.jpg",
    description:
      "Certificate of participation in the Artificial Intelligence & Christian Faith seminar held on 21 November 2026 at Gedung Serba Guna, Yayasan Del, Laguboti.",
    skills: ["Artificial Intelligence", "Tech Ethics", "Industry Seminar"],
  },
];