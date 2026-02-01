
export interface Skill {
  name: string;
  percentage: number;
  icon: string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  liveLink: string;
  githubLink: string;
  tags: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  score?: string;
}
