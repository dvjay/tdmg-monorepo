import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '@tdmg/ui';

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: 'Card Title',
    children: <p className="text-sm text-slate-600">Card content goes here.</p>,
  },
};

export const WithAction: Story = {
  args: {
    title: 'Card with Action',
    action: { label: 'View all', onClick: () => {} },
    children: <p className="text-sm text-slate-600">Card content goes here.</p>,
  },
};
