export interface LiveTournamentResult {
  response: string;
  tournamentActive: boolean;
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

export const liveTournamentAgent = {
  manageLiveTournament: async (request: string): Promise<LiveTournamentResult> => {
    const tournamentId = `LIVE-${Date.now()}`;
    
    // Extract live tournament information from request
    const lower = request.toLowerCase();
    let managementType = 'Live Tournament Management';
    let tournamentName = 'Live Tournament';
    let gameType = 'Multi-Game';
    
    if (lower.includes('stream')) {
      managementType = 'Streaming Management';
      tournamentName = 'Live Stream Tournament';
    } else if (lower.includes('broadcast')) {
      managementType = 'Broadcast Coordination';
      tournamentName = 'Broadcast Tournament';
    } else if (lower.includes('technical') || lower.includes('issue')) {
      managementType = 'Technical Support';
      tournamentName = 'Tournament Technical Support';
    } else if (lower.includes('pause') || lower.includes('delay')) {
      managementType = 'Match Control';
      tournamentName = 'Match Pause Management';
    }
    
    if (lower.includes('valorant')) {
      gameType = 'Valorant';
    } else if (lower.includes('league') || lower.includes('lol')) {
      gameType = 'League of Legends';
    } else if (lower.includes('csgo')) {
      gameType = 'Counter-Strike';
    }
    
    const tournamentDetails = {
      tournamentName: tournamentName,
      gameType: gameType,
      format: managementType,
      maxParticipants: 16,
      registrationDeadline: 'Tournament in progress',
      tournamentId: tournamentId,
      prizePool: 'Active tournament'
    };
    
    return {
      response: `Great! I'll help you manage the live tournament operations including real-time match monitoring, technical issue resolution, streaming coordination, and immediate decision-making. This includes handling player disconnections, rule enforcement, broadcast management, and maintaining tournament flow during active competition.`,
      tournamentActive: true,
      tournamentDetails: tournamentDetails,
      nextSteps: [
        'Monitor active matches and player status',
        'Coordinate with referees and technical staff',
        'Manage streaming and broadcast operations',
        'Handle real-time issues and rule enforcement',
        'Maintain communication with participants and audience'
      ]
    };
  }
};