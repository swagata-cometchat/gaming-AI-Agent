import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const setGraphicsQualityTool = createTool({
  id: 'set-graphics-quality',
  description: 'Adjust overall graphics quality and related rendering caps.',
  inputSchema: z.object({
    quality: z.enum(['low','medium','high','ultra']).describe('Preset quality level.'),
    resolution: z.string().optional().describe('Optional resolution override like 1920x1080.'),
    fpsCap: z.number().int().min(15).max(1000).optional().describe('Optional frames-per-second cap.'),
    vSync: z.boolean().optional().describe('Enable vertical sync.'),
  }).required({ quality: true }),
  outputSchema: z.object({
    action: z.literal('SET_GRAPHICS_QUALITY'),
    quality: z.string(),
    resolution: z.string().optional(),
    fpsCap: z.number().optional(),
    vSync: z.boolean().optional(),
    timestamp: z.string()
  }),
  execute: async ({ context: { quality, resolution, fpsCap, vSync } }) => ({
    action: 'SET_GRAPHICS_QUALITY' as const,
    quality,
    resolution,
    fpsCap,
    vSync,
    timestamp: new Date().toISOString()
  })
});
