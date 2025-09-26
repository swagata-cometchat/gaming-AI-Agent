import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';
import { TournamentCoordinatorAgent, TournamentCoordinationResult } from '../agents/tournament-coordinator-agent';

const internalTournamentCoordinator = new TournamentCoordinatorAgent();

const coordinateTournamentRequest = createStep({
  id: 'coordinate-tournament-request',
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
  execute: async ({ inputData }) => {
    if (!inputData) throw new Error('Missing input');
    
    const result: TournamentCoordinationResult = await internalTournamentCoordinator.coordinateTournament(
      inputData.request,
      inputData.organizer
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

export const tournamentCoordinatorWorkflow = createWorkflow({
  id: 'tournament-coordinator-workflow',
  inputSchema: z.object({
    request: z.string().min(3),
    organizer: z.string().optional(),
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
})
  .then(coordinateTournamentRequest)
  .commit();