
export interface Project {
  id: string;
  title: string;
  role: string;
  description: string;
  problem: string;
  features: string[];
  highlights: string[];
  techStack: string[];
  outcome?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Education {
  period: string;
  institution: string;
  degree: string;
  score?: string;
  location: string;
}

export interface Interest {
  name: string;
  icon: string;
}
