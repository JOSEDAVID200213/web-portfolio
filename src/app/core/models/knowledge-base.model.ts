export interface KnowledgeBase {
  name: string;
  title: string;
  bio: string;
  skills: string[];
  projects: KBProject[];
  education: KBEducation[];
  experience: KBExperience[];
  contact: KBContact;
  interests: string[];
  languages: string[];
  availability: string;
}

export interface KBProject {
  name: string;
  description: string;
  technologies: string[];
  role: string;
}

export interface KBEducation {
  degree: string;
  institution: string;
  year: string;
  description?: string;
}

export interface KBExperience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface KBContact {
  email: string;
  linkedin: string;
  github: string;
  website?: string;
}
