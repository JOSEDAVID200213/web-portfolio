import type { Meta, StoryObj } from '@storybook/angular';
import { TimelineItemComponent } from './timeline-item.component';

const meta: Meta<TimelineItemComponent> = {
  title: 'Components/TimelineItem',
  component: TimelineItemComponent,
  tags: ['autodocs'],
  argTypes: {
    experience: { control: 'object' },
    index: { control: 'number' },
    isFirst: { control: 'boolean' },
    isLast: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<TimelineItemComponent>;

export const Default: Story = {
  args: {
    index: 0,
    isFirst: true,
    isLast: false,
    experience: {
      id: '1',
      role: 'Senior Software Engineer',
      company: 'Tech Corp',
      startDate: 'Jan 2022',
      endDate: 'Present',
      description: 'Lead developer for enterprise applications using Angular and NestJS.',
      techStack: ['Angular', 'TypeScript', 'NestJS', 'PostgreSQL'],
    },
  },
};

export const LastItem: Story = {
  args: {
    index: 1,
    isFirst: false,
    isLast: true,
    experience: {
      id: '2',
      role: 'Full Stack Developer',
      company: 'Startup Inc',
      startDate: 'Mar 2020',
      endDate: 'Dec 2021',
      description: 'Built scalable web applications from scratch.',
      techStack: ['React', 'Node.js', 'MongoDB'],
    },
  },
};
