import { describe, expect, it } from 'vitest';
import { clamp, cn, isDefined } from './index.js';

describe('cn', () => {
  it('joins truthy classes', () => {
    expect(cn('a', null, 'b', false, undefined, 'c')).toBe('a b c');
  });
});

describe('clamp', () => {
  it('respects the range', () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-1, 0, 10)).toBe(0);
    expect(clamp(11, 0, 10)).toBe(10);
  });
});

describe('isDefined', () => {
  it('rejects null and undefined', () => {
    expect(isDefined(null)).toBe(false);
    expect(isDefined(undefined)).toBe(false);
    expect(isDefined(0)).toBe(true);
    expect(isDefined('')).toBe(true);
  });
});
