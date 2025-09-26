export interface MatchSchedulingResult {
  response: string;
  matchesScheduled: boolean;
  tournamentDetails?: {
    tournamentName: string;
    gameType: string;
    format: string;
    maxParticipants: number;
    registrationDeadline?: string;
    tournamentId: string;
    prizePool?: string;
  };
  nextSteps: string[];
}

export const matchSchedulingAgent = {
  scheduleMatches: async (request: string): Promise<MatchSchedulingResult> => {
    const tournamentId = `SCHEDULE-${Date.now()}`;
    
    // Extract scheduling information from request
    const lower = request.toLowerCase();
    let gameType = 'General Gaming';
    let tournamentName = 'Match Schedule';
    let format = 'Single Elimination';
    
    if (lower.includes('bracket')) {
      tournamentName = 'Tournament Bracket';
    } else if (lower.includes('qualifier')) {
      tournamentName = 'Qualifier Matches';
    } else if (lower.includes('final')) {
      tournamentName = 'Finals Schedule';
    }
    
    if (lower.includes('valorant')) {
      gameType = 'Valorant';
      format = 'Best of 3';
    } else if (lower.includes('league') || lower.includes('lol')) {
      gameType = 'League of Legends';
      format = 'Best of 5';
    } else if (lower.includes('csgo')) {
      gameType = 'Counter-Strike';
      format = 'Best of 3';
    }
    
    const tournamentDetails = {
      tournamentName: tournamentName,
      gameType: gameType,
      format: format,
      maxParticipants: 16,
      registrationDeadline: 'Schedule dependent',
      tournamentId: tournamentId,
      prizePool: 'TBD'
    };
    
    return {
      response: `Perfect! I'll help you create an optimized match schedule with proper timing between games, consideration for different time zones, and fair bracket progression. The schedule will include warm-up periods, break times, and contingency slots for potential delays or technical issues.`,
      matchesScheduled: true,
      tournamentDetails: tournamentDetails,
      nextSteps: [
        'Generate tournament bracket with seeding',
        'Schedule match times with proper intervals',
        'Assign referees and moderators to matches',
        'Set up streaming and broadcast schedule',
        'Create backup plans for technical issues'
      ]
    };
  }
};