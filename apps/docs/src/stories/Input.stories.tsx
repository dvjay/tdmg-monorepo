import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '@tdmg/shadcn';

const meta: Meta<typeof Input> = {
  title: 'Shadcn/Input',
  component: Input,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: { placeholder: 'Enter text...' },
};

export const Disabled: Story = {
  args: { placeholder: 'Disabled input', disabled: true },
};

export const WithValue: Story = {
  args: { defaultValue: 'Hello, world!', readOnly: true },
};

export const Password: Story = {
  args: { type: 'password', placeholder: 'Enter password...' },
};
