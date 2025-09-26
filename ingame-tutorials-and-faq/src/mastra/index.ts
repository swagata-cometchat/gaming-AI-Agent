import { Mastra } from '@mastra/core';
import { gamingTutorialAgent } from './agents';
import { gameGuideRetriever, ingestGameGuides } from './tools';

export const mastra = new Mastra({
  agents: { 'gaming-tutorial': gamingTutorialAgent },
  tools: { gameGuideRetriever, ingestGameGuides },
  workflows: [],
  server: {
    build: { 
      swaggerUI: true 
    }
  }
});

export * from './agents';
export * from './tools';