import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { TournamentCoordinatorAgent, TournamentCoordinationResult } from '../agents/tournament-coordinator-agent';

const internalTournamentCoordinator = new TournamentCoordinatorAgent();

export const tournamentCoordinatorTool = createTool({
  id: 'tournamentCoordinator',
  description: 'Coordinate tournament activities including setup, match scheduling, player management, live operations, and results tracking.',
  inputSchema: z.object({
    request: z.string().min(3).describe('Tournament coordination request from organizer or participant'),
    organizer: z.string().optional().describe('Name of the tournament organizer making the request'),
  }),
  outputSchema: z.object({
    response: z.string(),
    routedTo: z.enum(['tournament-setup', 'match-scheduling', 'player-management', 'live-tournament', 'results-tracking']),
    actionTaken: z.boolean(),
    tournamentDetails: z.object({
      tournamentName: z.string(),
      gameType: z.string(),
      format: z.string(),
      maxParticipants: z.number(),
      registrationDeadline: z.string().optional(),
      tournamentId: z.string(),
      prizePool: z.string().optional(),
    }).optional(),
    coordinationType: z.enum(['setup', 'scheduling', 'player-management', 'live-operations', 'results']),
    nextSteps: z.array(z.string()),
  }),
  execute: async ({ context }) => {
    const { request, organizer } = context as { 
      request: string; 
      organizer?: string; 
    };
    
    const result: TournamentCoordinationResult = await internalTournamentCoordinator.coordinateTournament(
      request, 
      organizer
    );
    
    return {
      response: result.response,
      routedTo: result.routedTo,
      actionTaken: result.actionTaken,
      tournamentDetails: result.tournamentDetails,
      coordinationType: result.coordinationType,
      nextSteps: result.nextSteps,
    };
  },
});