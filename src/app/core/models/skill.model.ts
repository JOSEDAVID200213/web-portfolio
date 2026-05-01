export interface Skill {
  name: string;
  icon: string;
  proficiency: number;
  category: 'frontend' | 'backend' | 'data-ai' | 'devops';
}

export interface SkillGroup {
  category: string;
  label: string;
  skills: Skill[];
}
