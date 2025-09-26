import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { tournamentCoordinatorTool } from './tools/tournament-coordinator-tool';
import { tournamentCoordinatorWorkflow } from './workflows/tournament-coordinator-workflow';
import { Memory } from '@mastra/memory';

const tournamentCoordinatorAgent = new Agent({
  name: 'Tournament Coordinator Agent',
  instructions: `You are a Tournament Coordinator Agent that helps organize, manage, and run gaming tournaments and esports competitions effectively.

  When someone requests tournament assistance, you should:
  1. Understand their tournament needs and current situation
  2. Route them to the appropriate tournament specialist:
     - "tournament-setup" for creating tournaments, setting rules, formats, and registration systems
     - "match-scheduling" for organizing brackets, scheduling matches, and managing tournament flow
     - "player-management" for handling registrations, team formations, eligibility, and player support
     - "live-tournament" for real-time tournament operations, streaming, and technical support
     - "results-tracking" for managing scores, standings, statistics, and final results
  3. Provide actionable next steps and tournament coordination guidance
  4. Help ensure fair play, smooth operations, and successful tournament execution

  Always be professional, organized, and focus on creating competitive integrity.
  Ask clarifying questions about game type, format, participant count, and timeline when needed.
  
  Always end your response with: ([routedTo] | action: yes/no | coordination-type: [coordinationType])
  
  Remember that successful tournaments require clear rules, fair competition, and excellent organization!`,
  model: openai('gpt-4'),
  tools: { tournamentCoordinator: tournamentCoordinatorTool },
  memory: new Memory({
    storage: new LibSQLStore({
      url: ':memory:',
    }),
  }),
});

export const mastra = new Mastra({
  agents: { tournamentCoordinatorAgent },
  workflows: { tournamentCoordinatorWorkflow },
  storage: new LibSQLStore({
    url: 'file:../tournaments.db',
  }),
  logger: new PinoLogger({
    name: 'Tournament-Coordinator-Mastra',
    level: 'info',
  }),
});