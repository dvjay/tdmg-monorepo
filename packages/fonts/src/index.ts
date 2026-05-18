/**
 * Shared font tokens for @tdmg apps and libraries.
 *
 * Consumers can use the font stack strings directly or map them to a Tailwind
 * theme. Apps that need bundled webfonts (Next.js `next/font`, Vite's font
 * loaders) should re-export from here so the font choice stays centralized.
 */

export const fonts = {
  sans: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  serif: 'ui-serif, Georgia, "Times New Roman", serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
} as const;

export type FontFamily = keyof typeof fonts;

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export type FontWeight = keyof typeof fontWeights;
