import { defineWorkspace } from 'vitest/config';

export default defineWorkspace([
  'packages/util/vitest.config.ts',
  'packages/shadcn/vitest.config.ts',
  'packages/ui/vitest.config.ts',
  'apps/clothing-store/vitest.config.ts',
  'apps/docs/vitest.config.ts',
  'apps/tdmgui/vitest.config.ts',
]);
