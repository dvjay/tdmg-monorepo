import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card } from './card.js';

describe('Card', () => {
  it('renders title and children', () => {
    render(
      <Card title="Hello">
        <p>body</p>
      </Card>,
    );
    expect(screen.getByText('Hello')).toBeTruthy();
    expect(screen.getByText('body')).toBeTruthy();
  });
});
