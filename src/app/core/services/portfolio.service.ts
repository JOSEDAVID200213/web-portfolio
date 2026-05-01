import { Injectable, signal, computed } from '@angular/core';
import { Project } from '../models/project.model';
import { Skill, SkillGroup } from '../models/skill.model';
import { Experience } from '../models/experience.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  // ─── Filter State ───
  readonly selectedCategory = signal<string>('all');

  readonly projects = signal<Project[]>([]);

  // ─── Computed: Filtered Projects ───
  readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const all = this.projects();
    if (category === 'all') return all;
    return all.filter(p => p.category === category);
  });

  // ─── Computed: Featured Projects ───
  readonly featuredProjects = computed(() =>
    this.projects().filter(p => p.featured)
  );

  // ─── Categories ───
  readonly categories = signal([
    { id: 'all', label: 'All Projects' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'data', label: 'Data' },
    { id: 'ai', label: 'AI / ML' },
  ]);

  // ─── Skills Data ───
  readonly skills = signal<Skill[]>([
    // Frontend
    { name: 'Angular', icon: 'angular', proficiency: 92, category: 'frontend' },
    { name: 'TypeScript', icon: 'typescript', proficiency: 90, category: 'frontend' },
    { name: 'TailwindCSS', icon: 'tailwind', proficiency: 88, category: 'frontend' },
    { name: 'HTML/CSS', icon: 'html', proficiency: 95, category: 'frontend' },
    { name: 'JavaScript', icon: 'javascript', proficiency: 90, category: 'frontend' },
    // Backend
    { name: 'NestJS', icon: 'nestjs', proficiency: 85, category: 'backend' },
    { name: 'Node.js', icon: 'nodejs', proficiency: 82, category: 'backend' },
    { name: 'PostgreSQL', icon: 'postgresql', proficiency: 78, category: 'backend' },
    { name: 'Express', icon: 'express', proficiency: 80, category: 'backend' },
    // Data & AI
    { name: 'Python', icon: 'python', proficiency: 90, category: 'data-ai' },
    { name: 'PyTorch', icon: 'pytorch', proficiency: 82, category: 'data-ai' },
    { name: 'Machine Learning', icon: 'ml', proficiency: 85, category: 'data-ai' },
    { name: 'pandas', icon: 'pandas', proficiency: 80, category: 'data-ai' },
    { name: 'scikit-learn', icon: 'sklearn', proficiency: 78, category: 'data-ai' },
    // DevOps
    { name: 'Docker', icon: 'docker', proficiency: 78, category: 'devops' },
    { name: 'Git', icon: 'git', proficiency: 88, category: 'devops' },
    { name: 'Linux', icon: 'linux', proficiency: 75, category: 'devops' },
    { name: 'CI/CD', icon: 'cicd', proficiency: 72, category: 'devops' },
  ]);

  // ─── Computed: Grouped Skills ───
  readonly groupedSkills = computed<SkillGroup[]>(() => {
    const categoryLabels: Record<string, string> = {
      'frontend': 'Frontend',
      'backend': 'Backend',
      'data-ai': 'Data & AI',
      'devops': 'DevOps',
    };
    const groups: Record<string, Skill[]> = {};
    for (const skill of this.skills()) {
      if (!groups[skill.category]) {
        groups[skill.category] = [];
      }
      groups[skill.category].push(skill);
    }
    return Object.entries(groups).map(([category, skills]) => ({
      category,
      label: categoryLabels[category] || category,
      skills: skills.sort((a, b) => b.proficiency - a.proficiency),
    }));
  });

  // ─── Experience Data ───
  readonly experiences = signal<Experience[]>([
    {
      id: 'exp-1',
      company: 'Tech Company',
      role: 'Full-Stack Developer',
      startDate: '2023',
      endDate: 'Present',
      description: 'Developing and maintaining web applications using Angular and NestJS. Leading frontend architecture decisions and implementing CI/CD pipelines.',
      techStack: ['Angular', 'NestJS', 'PostgreSQL', 'Docker'],
    },
    {
      id: 'exp-2',
      company: 'AI Research Lab',
      role: 'Machine Learning Research Assistant',
      startDate: '2022',
      endDate: '2023',
      description: 'Conducted research on deep learning models for image classification. Implemented transfer learning approaches with EfficientNet and ConvNeXt architectures.',
      techStack: ['Python', 'PyTorch', 'NumPy', 'GradCAM'],
    },
    {
      id: 'exp-3',
      company: 'Software Studio',
      role: 'Frontend Developer',
      startDate: '2021',
      endDate: '2022',
      description: 'Built responsive web applications and SPAs. Collaborated in agile teams to deliver pixel-perfect UI implementations from Figma designs.',
      techStack: ['Angular', 'TypeScript', 'SCSS', 'RxJS'],
    },
    {
      id: 'exp-4',
      company: 'University',
      role: 'Teaching Assistant — Programming Fundamentals',
      startDate: '2020',
      endDate: '2021',
      description: 'Assisted in teaching programming courses. Graded assignments, led lab sessions, and mentored students in Python and data structures.',
      techStack: ['Python', 'Java', 'Data Structures', 'Algorithms'],
    },
  ]);

  // ─── Methods ───
  setCategory(category: string): void {
    this.selectedCategory.set(category);
  }
}
