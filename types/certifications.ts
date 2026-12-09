/** Structure representing a single certification or badge entry. */
export interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  image?: string;
  description: string;
  skills: string[];
  verifyUrl?: string;
}
