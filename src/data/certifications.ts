export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  icon: string;
  color: string;
}

export const certifications: Certification[] = [
  {
    id: "cert-aws-sa",
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "Certified",
    credentialId: "AWS Certified Solutions Architect",
    icon: "aws",
    color: "from-orange-500 to-yellow-500",
  },
];
