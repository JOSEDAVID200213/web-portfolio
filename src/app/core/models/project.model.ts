export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  category: 'frontend' | 'backend' | 'data' | 'ai';
  image: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}
