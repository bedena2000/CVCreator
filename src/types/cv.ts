export type SectionType =
  | "experience"
  | "education"
  | "projects"
  | "skills"
  | "certifications"
  | "languages"
  | "custom";

export interface SocialLink {
  id: string;
  platform: "LinkedIn" | "GitHub" | "Twitter" | "Portfolio" | "Other";
  url: string;
}

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  avatarUrl?: string;
  socials: SocialLink[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface Project {
  id: string;
  name: string;
  link: string;
  description: string;
  technologies: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface Language {
  id: string;
  name: string;
  level: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  skills: string[];
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
}

export interface CVData {
  metadata: {
    templateId: string;
    primaryColor: string;
    fontSize: number;
    fontFamily: string;
  };
  personalInfo: PersonalInfo;
  sections: {
    experiences: Experience[];
    educations: Education[];
    projects: Project[];
    certifications: Certification[];
    skillGroups: SkillGroup[];
    languages: Language[]; // Included here
    custom: CustomSection[];
  };
}

export const EMPTY_CV: CVData = {
  metadata: {
    templateId: "modern-01",
    primaryColor: "#0ea5e9",
    fontSize: 12,
    fontFamily: "Inter",
  },
  personalInfo: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    summary: "",
    socials: [],
  },
  sections: {
    experiences: [],
    educations: [],
    projects: [],
    certifications: [],
    skillGroups: [],
    languages: [],
    custom: [],
  },
};
