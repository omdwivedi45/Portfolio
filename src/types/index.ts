export interface SocialLink {
  name: string;
  url: string;
  icon: "Github" | "Linkedin" | "Mail" | "Phone" | "Globe";
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  score: string;
}

export interface Metric {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  detail: string;
}

export interface UserProfile {
  name: string;
  firstName: string;
  title: string;
  roles: string[];
  headline: string;
  tagline: string;
  summary: string[];
  currentRole: { title: string; company: string; since: string };
  education: EducationItem;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  portfolio: string;
  avatarUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  metrics: Metric[];
  focusAreas: { title: string; description: string; icon: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  skills: string[];
  image?: string;
  isCurrent?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: string[];
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  icon: string;
  accent: "violet" | "cyan" | "emerald";
  problem: string;
  execution: string;
  impact: string;
  metrics: ProjectMetric[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  role: string;
  year: string;
  status: string;
}

export interface SideProject {
  id: string;
  title: string;
  stack: string[];
  description: string;
  icon: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  image: string;
  skills: string[];
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  category: string;
}
