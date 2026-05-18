import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '@tdmg/shadcn';

const meta: Meta<typeof Button> = {
  title: 'Shadcn/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline', 'ghost', 'destructive'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: { children: 'Button', variant: 'default' },
};

export const Outline: Story = {
  args: { children: 'Button', variant: 'outline' },
};

export const Ghost: Story = {
  args: { children: 'Button', variant: 'ghost' },
};

export const Destructive: Story = {
  args: { children: 'Button', variant: 'destructive' },
};

export const Small: Story = {
  args: { children: 'Small', size: 'sm' },
};

export const Large: Story = {
  args: { children: 'Large', size: 'lg' },
};

export const Disabled: Story = {
  args: { children: 'Disabled', disabled: true },
};
