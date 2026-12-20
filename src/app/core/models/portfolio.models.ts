export type Language = 'ar' | 'en';
export type Direction = 'rtl' | 'ltr';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface SiteConfig {
  brandName: string;
  ownerName: LocalizedText;
  displayName: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  cvUrl: string;
  siteUrl: string;
  contactEndpoint: string;
}

export type SectionId =
  | 'hero'
  | 'about'
  | 'projects'
  | 'skills'
  | 'services'
  | 'experience'
  | 'education'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: LocalizedText;
}

export interface HeroMetric {
  value?: number;
  displayValue?: LocalizedText;
  suffix?: string;
  prefix?: string;
  label: LocalizedText;
  description: LocalizedText;
}

export interface ValuePillar {
  icon: 'angular' | 'architecture' | 'layers';
  title: LocalizedText;
  description: LocalizedText;
  highlights: string[];
}

export interface QuickInfoItem {
  label: LocalizedText;
  value: LocalizedText;
}

export type ProjectCategoryId = 'all' | 'erp' | 'web-mobile' | 'hospitality';

export interface ProjectCategoryFilter {
  id: ProjectCategoryId;
  label: LocalizedText;
}

export interface ProjectScreenshot {
  src: string;
  caption: LocalizedText;
}

export interface ProjectItem {
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: LocalizedText;
  date?: LocalizedText;
  accentColor: string;
  previewImage: string;
  summary: LocalizedText;
  topTech: string[];
  allTech: string[];
  githubUrl: string;
  isPrivate?: boolean;
  privateNote?: LocalizedText;
  liveDemoUrl: string;
  caseStudy: {
    objective: LocalizedText;
    features: LocalizedText[];
    angularRole: LocalizedText;
    metrics?: { value: number; suffix?: string; label: LocalizedText }[];
    screenshots: ProjectScreenshot[];
  };
}

export interface SkillBadge {
  name: string;
  note?: LocalizedText;
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  icon: 'frontend' | 'backend' | 'code' | 'database' | 'tools' | 'system';
  title: LocalizedText;
  subtitle: LocalizedText;
  featured?: boolean;
  skills: SkillBadge[];
}

export interface ServiceItem {
  id: string;
  icon: 'angular' | 'erp' | 'mobile';
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  type: LocalizedText;
  summary: LocalizedText;
  responsibilities: LocalizedText[];
}

export type EducationTabId = 'education' | 'tech-certs' | 'professional';

export interface EducationTab {
  id: EducationTabId;
  label: LocalizedText;
}

export interface EducationEntry {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  period: LocalizedText;
  highlight?: LocalizedText;
}

export type EducationItem = EducationEntry;

export interface CertificateGroup {
  id: string;
  issuer: LocalizedText;
  program?: LocalizedText;
  items: LocalizedText[];
}

export type CertificationGroup = CertificateGroup;

export type ContactMessageType = 'job' | 'freelance' | 'consultation';

export interface ContactPayload {
  name: string;
  email: string;
  type: ContactMessageType;
  message: string;
  website?: string; // Honeypot
}

export type ContactSubmitStatus =
  | 'idle'
  | 'submitting'
  | 'success'
  | 'fallback'
  | 'error';

export interface ContactSubmitResult {
  status: 'success' | 'fallback' | 'error';
  messageKey: 'sentSuccess' | 'fallbackNotice' | 'sentError';
}

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'info' | 'success' | 'warning';
}
