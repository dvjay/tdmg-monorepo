/**
 * Concatenate truthy class names. Lightweight alternative for non-tailwind contexts.
 */
export const cn = (...classes: Array<string | undefined | null | false>): string =>
  classes.filter(Boolean).join(' ');

/** Promise-based sleep. */
export const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/** Clamp `value` to the inclusive `[min, max]` range. */
export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

/** Type guard for non-null / non-undefined. */
export const isDefined = <T>(value: T | null | undefined): value is T =>
  value !== null && value !== undefined;
