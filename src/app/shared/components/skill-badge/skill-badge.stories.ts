import type { Meta, StoryObj } from '@storybook/angular';
import { SkillBadgeComponent } from './skill-badge.component';

const meta: Meta<SkillBadgeComponent> = {
  title: 'Components/SkillBadge',
  component: SkillBadgeComponent,
  tags: ['autodocs'],
  argTypes: {
    skill: { control: 'object' },
  },
};

export default meta;
type Story = StoryObj<SkillBadgeComponent>;

export const Default: Story = {
  args: {
    skill: {
      name: 'Angular',
      icon: 'angular-logo',
      proficiency: 95,
      category: 'frontend',
    },
  },
};

export const Advanced: Story = {
  args: {
    skill: {
      name: 'PyTorch',
      icon: 'pytorch-logo',
      proficiency: 85,
      category: 'data-ai',
    },
  },
};
