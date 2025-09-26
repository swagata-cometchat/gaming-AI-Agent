import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const toggleSoundTool = createTool({
  id: 'toggle-sound',
  description: 'Enable or disable game sound globally (music + sfx or both).',
  inputSchema: z.object({
    enabled: z.boolean().describe('Whether sound should be enabled (true) or muted (false).'),
    scope: z.enum(['all','music','sfx']).default('all').describe('Which audio scope to toggle (all, music only, or sfx only).')
  }).required({ enabled: true }),
  outputSchema: z.object({
    action: z.literal('TOGGLE_SOUND'),
    enabled: z.boolean(),
    scope: z.string(),
    timestamp: z.string()
  }),
  execute: async ({ context: { enabled, scope='all' } }) => ({
    action: 'TOGGLE_SOUND' as const,
    enabled,
    scope,
    timestamp: new Date().toISOString()
  })
});
