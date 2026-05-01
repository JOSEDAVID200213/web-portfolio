import type { Meta, StoryObj } from '@storybook/angular';
import { ProjectCardComponent } from './project-card.component';

const meta: Meta<ProjectCardComponent> = {
  title: 'Components/ProjectCard',
  component: ProjectCardComponent,
  tags: ['autodocs'],
  argTypes: {
    project: { control: 'object' },
  },
};

export default meta;
type Story = StoryObj<ProjectCardComponent>;

export const Default: Story = {
  args: {
    project: {
      id: '1',
      title: 'AI Image Classifier',
      description: 'Deep learning pipeline for medical image classification using EfficientNet, ConvNeXt, and GradCAM visualization for explainable AI.',
      techStack: ['Python', 'PyTorch', 'TorchVision', 'Pandas'],
      category: 'ai',
      featured: true,
      githubUrl: 'https://github.com/username/repo',
      liveUrl: 'https://demo.example.com',
    },
  },
};

export const WithoutLinks: Story = {
  args: {
    project: {
      id: '2',
      title: 'Internal Dashboard',
      description: 'Enterprise dashboard for data monitoring and analytics.',
      techStack: ['Angular', 'TypeScript', 'Tailwind'],
      category: 'web',
      featured: false,
    },
  },
};
