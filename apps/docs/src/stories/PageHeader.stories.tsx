import type { Meta, StoryObj } from '@storybook/react';
import { PageHeader } from '@tdmg/ui';

const meta: Meta<typeof PageHeader> = {
  title: 'UI/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PageHeader>;

export const Default: Story = {
  args: { title: 'Page Title' },
};

export const WithSubtitle: Story = {
  args: {
    title: 'Page Title',
    subtitle: 'A brief description of this page.',
  },
};
