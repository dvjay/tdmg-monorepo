import { describe, expect, it } from 'vitest';
import { fonts, fontWeights } from './index.js';

describe('fonts', () => {
  it('exports sans, serif, and mono stacks', () => {
    expect(fonts).toHaveProperty('sans');
    expect(fonts).toHaveProperty('serif');
    expect(fonts).toHaveProperty('mono');
  });

  it('sans stack leads with Inter', () => {
    expect(fonts.sans.startsWith('Inter')).toBe(true);
  });

  it('mono stack leads with JetBrains Mono', () => {
    expect(fonts.mono.startsWith('"JetBrains Mono"')).toBe(true);
  });
});

describe('fontWeights', () => {
  it('maps named weights to numeric values', () => {
    expect(fontWeights.regular).toBe(400);
    expect(fontWeights.medium).toBe(500);
    expect(fontWeights.semibold).toBe(600);
    expect(fontWeights.bold).toBe(700);
  });
});
