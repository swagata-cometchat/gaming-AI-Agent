import { tournamentSetupAgent } from './tournament-setup-agent';
import { matchSchedulingAgent } from './match-scheduling-agent';
import { playerManagementAgent } from './player-management-agent';
import { liveTournamentAgent } from './live-tournament-agent';

export interface TournamentCoordinationResult {
  response: string;
  routedTo: 'tournament-setup' | 'match-scheduling' | 'player-management' | 'live-tournament' | 'results-tracking';
  actionTaken: boolean;
  tournamentDetails?: {
    tournamentName: string;
    gameType: string;
    format: string;
    maxParticipants: number;
    registrationDeadline?: string;
    tournamentId: string;
    prizePool?: string;
  };
  coordinationType: 'setup' | 'scheduling' | 'player-management' | 'live-operations' | 'results';
  nextSteps: string[];
}

export class TournamentCoordinatorAgent {
  async coordinateTournament(request: string, organizer?: string): Promise<TournamentCoordinationResult> {
    const lower = request.toLowerCase();
    
    // Tournament setup keywords
    const setupKeywords = [
      'create tournament', 'new tournament', 'setup tournament', 'tournament setup',
      'tournament rules', 'tournament format', 'prize pool', 'registration'
    ];
    
    // Match scheduling keywords
    const schedulingKeywords = [
      'schedule matches', 'bracket', 'match schedule', 'tournament schedule',
      'seeding', 'match times', 'finals', 'semifinals', 'qualifier'
    ];
    
    // Player management keywords
    const playerKeywords = [
      'player registration', 'team formation', 'player management', 'signup',
      'participants', 'eligibility', 'skill rating', 'dispute', 'violation'
    ];
    
    // Live tournament keywords
    const liveKeywords = [
      'live tournament', 'streaming', 'broadcast', 'technical issue',
      'pause match', 'delay', 'real-time', 'match control', 'referee'
    ];
    
    // Results tracking keywords (we'll create a simple handler for now)
    const resultsKeywords = [
      'results', 'scores', 'standings', 'leaderboard', 'statistics',
      'winner', 'champion', 'tournament results', 'final results'
    ];

    // Route to appropriate specialist
    if (setupKeywords.some(keyword => lower.includes(keyword))) {
      const result = await tournamentSetupAgent.setupTournament(request);
      return {
        response: result.response,
        routedTo: 'tournament-setup',
        actionTaken: result.tournamentCreated,
        tournamentDetails: result.tournamentDetails,
        coordinationType: 'setup',
        nextSteps: result.nextSteps
      };
    }

    if (schedulingKeywords.some(keyword => lower.includes(keyword))) {
      const result = await matchSchedulingAgent.scheduleMatches(request);
      return {
        response: result.response,
        routedTo: 'match-scheduling',
        actionTaken: result.matchesScheduled,
        tournamentDetails: result.tournamentDetails,
        coordinationType: 'scheduling',
        nextSteps: result.nextSteps
      };
    }

    if (playerKeywords.some(keyword => lower.includes(keyword))) {
      const result = await playerManagementAgent.managePlayers(request);
      return {
        response: result.response,
        routedTo: 'player-management',
        actionTaken: result.playersManaged,
        tournamentDetails: result.tournamentDetails,
        coordinationType: 'player-management',
        nextSteps: result.nextSteps
      };
    }

    if (liveKeywords.some(keyword => lower.includes(keyword))) {
      const result = await liveTournamentAgent.manageLiveTournament(request);
      return {
        response: result.response,
        routedTo: 'live-tournament',
        actionTaken: result.tournamentActive,
        tournamentDetails: result.tournamentDetails,
        coordinationType: 'live-operations',
        nextSteps: result.nextSteps
      };
    }

    if (resultsKeywords.some(keyword => lower.includes(keyword))) {
      // Simple results handler - in a real implementation, this would be a full agent
      const tournamentId = `RESULTS-${Date.now()}`;
      return {
        response: `Perfect! I'll help you track and manage tournament results, including match scores, player statistics, final standings, and championship outcomes. This includes updating leaderboards, calculating rankings, and preparing final tournament reports.`,
        routedTo: 'results-tracking',
        actionTaken: true,
        tournamentDetails: {
          tournamentName: 'Results Tracking',
          gameType: 'Multi-Game',
          format: 'Results Management',
          maxParticipants: 0,
          tournamentId: tournamentId,
          prizePool: 'Results dependent'
        },
        coordinationType: 'results',
        nextSteps: [
          'Set up automated score tracking system',
          'Create live leaderboards and standings',
          'Generate tournament statistics and analytics',
          'Prepare final results and championship reports',
          'Distribute prizes and awards to winners'
        ]
      };
    }

    // Default to tournament setup for general requests
    const result = await tournamentSetupAgent.setupTournament(request);
    return {
      response: result.response,
      routedTo: 'tournament-setup',
      actionTaken: result.tournamentCreated,
      tournamentDetails: result.tournamentDetails,
      coordinationType: 'setup',
      nextSteps: result.nextSteps
    };
  }
}