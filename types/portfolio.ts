export type SocialPlatform = "GitHub" | "LinkedIn" | "Instagram";

export type SocialLink = {
  label: SocialPlatform;
  href: string | null;
};

export type PublicationStatus = "published" | "draft" | "sample";

export type ProjectMedia = {
  focalPoint?: string;
  src: string;
  alt: string;
  kind?: "image" | "pdf";
  width?: number;
  height?: number;
  caption?: string;
};

export type Project = {
  previewCopy?: boolean;
  id: string;
  publicationStatus: PublicationStatus;
  subtitle?: string;
  team?: string;
  featuredOrder?: number;
  visualMode: "drone" | "vision" | "dashboard" | "software" | "robotics";
  poster?: ProjectMedia;
  videos?: readonly { src: string; title: string; poster?: string }[];
  relatedProjects?: readonly string[];
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: readonly string[];
  year: string | null;
  role: string | null;
  image: ProjectMedia | null;
  gallery: readonly ProjectMedia[];
  github: string | null;
  liveDemo: string | null;
  featured: boolean;
  caseStudy: {
    overview: string | null;
    challenge: string | null;
    approach: string | null;
    outcome: string | null;
    constraints?: string;
    architecture?: string;
    decisions?: string;
    implementation?: string;
    limitations?: string;
    lessons?: string;
  } | null;
};

export type Achievement = {
  id: string;
  publicationStatus: PublicationStatus;
  alt?: string;
  relatedProject?: string;
  featured?: boolean;
  displayOrder?: number;
  title: string;
  organization: string;
  year: string;
  description: string;
  image: string | null;
  category: string;
  link: string | null;
};

export type Certificate = {
  id: string;
  slug: string;
  publicationStatus: PublicationStatus;
  description?: string;
  displayOrder?: number;
  publicCredentialId?: boolean;
  title: string;
  issuer: string;
  date: string | null;
  credentialId: string | null;
  credentialUrl: string | null;
  image: string | null;
  pdf: string | null;
  category: string;
  selected: boolean;
};

export type Experience = {
  id: string;
  publicationStatus?: PublicationStatus;
  contributions?: readonly string[];
  achievements?: readonly string[];
  relatedProjects?: readonly string[];
  image?: ProjectMedia;
  href?: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  category: "Leadership" | "Experience" | "Community";
};

export type SkillGroup = {
  category: string;
  description?: string;
  relatedProjects?: readonly string[];
  displayOrder?: number;
  skills: readonly string[];
};

export type Profile = {
  name: string;
  displayName?: string;
  location?: string;
  biography?: readonly string[];
  heroVisual?: "quadrotor";
  photo?: ProjectMedia;
  title: string;
  subtitle: string;
  introduction: string;
  email: string;
  phone?: string | null;
  socials: readonly SocialLink[];
};

export type Resume = {
  introduction: string;
  sample?: boolean;
  viewUrl: string | null;
  downloadUrl: string | null;
  status: string;
};
