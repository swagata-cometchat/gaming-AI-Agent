import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { gameSettingsAgent } from './agents/game-settings-agent';

export const mastra = new Mastra({
  agents: { gameSettingsAgent },
  logger: new PinoLogger({ name: 'Game Settings Mastra', level: 'info' })
});
