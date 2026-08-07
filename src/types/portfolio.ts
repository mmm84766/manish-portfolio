export interface PersonalInfo {
  name: string
  title: string
  email: string
  phone: string
  location: string
  linkedin: string
  github: string
  resumeUrl: string
  availability: string
  summary: string
  bio: string[]
}

export interface ExperienceEntry {
  id: string
  company: string
  title: string
  startDate: string
  endDate: string | 'Present'
  location: string
  isCurrent: boolean
  contributions: string[]
}

export type ProjectCategory = 'GenAI' | 'MLOps' | 'ComputerVision' | 'All'

export interface ProjectEntry {
  id: string
  title: string
  description: string
  techStack: string[]
  outcome: string
  category: ProjectCategory
  link?: string
}

export interface SkillCategory {
  category: string
  skills: string[]
  color: string
}

export interface CertificationEntry {
  id: string
  name: string
  issuer: string
  issuerIcon: string
  date: string
  validUntil?: string
  isActive: boolean
}

export interface AchievementEntry {
  id: string
  headline: string
  description: string
  metric?: string
  icon: string
}

export type TechGroup = 'AI/ML' | 'Cloud' | 'Frameworks' | 'Infrastructure' | 'Databases'

export interface TechEntry {
  name: string
  group: TechGroup
  icon: string
}

export interface EducationEntry {
  id: string
  degree: string
  institution: string
  duration: string
  location: string
}

export interface AIExpertiseDomain {
  id: string
  title: string
  icon: string
  description: string
  tags: string[]
}

export interface StatEntry {
  label: string
  value: number
  suffix: string
}

export interface SiteConfig {
  title: string
  description: string
  ogImage: string
  ogUrl: string
  twitterHandle: string
  canonicalUrl: string
}

export interface PortfolioData {
  personalInfo: PersonalInfo
  experience: ExperienceEntry[]
  education: EducationEntry[]
  skills: SkillCategory[]
  certifications: CertificationEntry[]
  achievements: AchievementEntry[]
  projects: ProjectEntry[]
  techStack: TechEntry[]
  aiExpertise: AIExpertiseDomain[]
  stats: StatEntry[]
  siteConfig: SiteConfig
}
