export interface Skill {
  id: string;
  name: string;
  category: 'Language' | 'Library' | 'Tool' | 'Soft Skill';
  level: number; // 1-100
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
  image?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  link?: string;
  logo?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  year: string;
  description?: string;
}

export interface UserProfile {
  name: string;
  role: string;
  bio: string;
  avatar?: string;
  social: {
    github?: string;
    linkedin?: string;
    email?: string;
    instagram?: string;
    facebook?: string;
    whatsapp?: string;
    telegram?: string;
    snapchat?: string;
    pinterest?: string;
  };
}

export interface AppData {
  profile: UserProfile;
  skills: Skill[];
  projects: Project[];
  certificates: Certificate[];
  education: Education[];
}