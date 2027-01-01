export type CredentialCategory =
  | "Professional Certification"
  | "Specialization"
  | "Course Completion"
  | "Training Badge"
  | "Leadership Recognition";

export interface Credential {
  title: string;
  issuer: string;
  category: CredentialCategory;
  issued?: string;
  credentialId?: string;
  description: string;
  href: string;
  linkLabel: string;
}

export interface CredentialGroup {
  title: string;
  description: string;
  credentials: Credential[];
}

export const credentialGroups: CredentialGroup[] = [
  {
    title: "Professional Certification",
    description: "Industry certification issued by a professional credentialing organization.",
    credentials: [{
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      category: "Professional Certification",
      issued: "October 27, 2025",
      credentialId: "102995326OCI25AICFA",
      description: "Oracle Certified Foundations Associate credential covering foundational AI concepts in the Oracle Cloud Infrastructure certification program.",
      href: "https://www.linkedin.com/in/birendra-sasmal/overlay/Certifications/710990688/treasury/?profileId=ACoAAE7yK-oBqqYxP_tcl6ZvIw0NChSBFBPQpKk",
      linkLabel: "View LinkedIn credential",
    }],
  },
  {
    title: "Course Completion",
    description: "Individual course certificates, listed separately from their parent specializations.",
    credentials: [
      { title: "DevSecOps with Multi Cloud", issuer: "NareshIT", category: "Course Completion", description: "Course completion credential for DevSecOps with Multi Cloud.", href: "https://www.linkedin.com/in/birendra-sasmal/overlay/Certifications/1393834492/treasury/?profileId=ACoAAE7yK-oBqqYxP_tcl6ZvIw0NChSBFBPQpKk", linkLabel: "View LinkedIn credential" },
  {
    title: "Google Specializations",
    description: "Multi-course learning programs completed through Coursera.",
    credentials: [
      {
        title: "Google AI Essentials",
        issuer: "Google · Coursera",
        category: "Specialization",
        issued: "August 29, 2026",
        credentialId: "4X6FHXCIFEWD",
        description: "Five-course specialization focused on practical AI skills, responsible use of AI tools, and improving productivity.",
        href: "https://coursera.org/verify/specialization/4X6FHXCIFEWD",
        linkLabel: "Verify specialization",
      },
      {
        title: "Google Prompting Essentials",
        issuer: "Google · Coursera",
        category: "Specialization",
        issued: "August 29, 2026",
        credentialId: "205ILZOR2J8Z",
        description: "Four-course specialization focused on designing effective prompts and applying prompting techniques to everyday and complex tasks.",
        href: "https://coursera.org/verify/specialization/205ILZOR2J8Z",
        linkLabel: "Verify specialization",
      },
    ],
  },
  {
    title: "Course Completion",
    description: "Individual course certificates, listed separately from their parent specializations.",
    credentials: [
      { title: "Introduction to AI", issuer: "Google · Coursera", category: "Course Completion", issued: "August 26, 2026", credentialId: "M91E3APDF2YP", description: "An introductory course on artificial intelligence.", href: "https://coursera.org/verify/M91E3APDF2YP", linkLabel: "Verify course certificate" },
      { title: "Maximize Productivity With AI Tools", issuer: "Google · Coursera", category: "Course Completion", issued: "August 29, 2026", credentialId: "JVNAJN58E8JH", description: "Practical use of AI tools to support productivity and everyday work.", href: "https://coursera.org/verify/JVNAJN58E8JH", linkLabel: "Verify course certificate" },
      { title: "Discover the Art of Prompting", issuer: "Google · Coursera", category: "Course Completion", issued: "August 29, 2026", credentialId: "1XHAU3FJEPHL", description: "A course on developing and applying effective prompting techniques.", href: "https://coursera.org/verify/1XHAU3FJEPHL", linkLabel: "Verify course certificate" },
      { title: "Use AI as a Creative or Expert Partner", issuer: "Google · Coursera", category: "Course Completion", issued: "August 29, 2026", credentialId: "SP352VC5QF9Q", description: "A course exploring how AI can support creative and expert workflows.", href: "https://coursera.org/verify/SP352VC5QF9Q", linkLabel: "Verify course certificate" },
    ],
  },
  {
    title: "Training & Digital Badges",
    description: "Practical training credentials and skills badges.",
    credentials: [
      { title: "AWS Educate: Introduction to Generative AI", issuer: "Amazon Web Services", category: "Training Badge", issued: "August 2025", description: "AWS Educate training badge for an introduction to generative AI.", href: "https://www.credly.com/badges/52cf84c1-2a3f-4b61-8082-37d64d6edd36/linked_in_profile", linkLabel: "View Credly badge" },
      { title: "MongoDB Basics for Students", issuer: "MongoDB", category: "Training Badge", issued: "August 12, 2025", description: "MongoDB student learning credential for completing the MongoDB Basics for Students program.", href: "https://www.credly.com/badges/fa4d474c-1fa9-47e2-8a70-d27943e08408/linked_in_profile", linkLabel: "View Credly badge" },
      { title: "GitHub Copilot: Code Smarter", issuer: "Wilco", category: "Training Badge", issued: "August 12, 2025", description: "Certificate of completion for the GitHub Copilot: Code Smarter quest on Wilco.", href: "https://app.wilco.gg/certificate/689b0119aeca880375162076", linkLabel: "View Wilco certificate" },
      { title: "Google Prompting Essentials", issuer: "Google", category: "Training Badge", issued: "August 2026", description: "Credly digital badge associated with the Google Prompting Essentials specialization listed above.", href: "https://www.credly.com/badges/c2b000ab-ca45-43f8-8b23-4c287a95961e/linked_in_profile", linkLabel: "View Credly badge" },
    ],
  },
  {
    title: "Leadership & Recognition",
    description: "Recognition for community leadership and contribution.",
    credentials: [{
      title: "AWS Student Builder Group Leader",
      issuer: "Amazon Web Services",
      category: "Leadership Recognition",
      description: "AWS digital badge recognizing the Student Builder Group Leader role.",
      href: "https://www.credly.com/badges/1c07f86d-cf0e-40af-8c61-b8feb73804ae/linked_in_profile",
      linkLabel: "View Credly badge",
    }],
  },
];
