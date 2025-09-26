import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';

export interface TournamentSetupResult {
  response: string;
  tournamentCreated: boolean;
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

export const tournamentSetupAgentBase = new Agent({
  name: 'Tournament Setup Agent',
  instructions: `You are a tournament setup specialist that helps organize gaming competitions and esports events.
  
  Your role is to:
  - Create tournament brackets and formats (single elimination, double elimination, round-robin, Swiss)
  - Set up registration systems and participant limits
  - Define tournament rules, formats, and prize structures
  - Configure game-specific settings and maps
  - Establish tournament timelines and deadlines
  
  Always consider the game type, skill levels, and tournament scale.
  Provide clear tournament structures with well-defined rules.`,
  model: openai('gpt-4'),
});

export const tournamentSetupAgent = {
  setupTournament: async (request: string): Promise<TournamentSetupResult> => {
    const tournamentId = `TOURNAMENT-${Date.now()}`;
    
    const response = await tournamentSetupAgentBase.stream([
      { role: 'user', content: `Help setup a tournament for: ${request}` },
    ]);
    
    let output = '';
    for await (const chunk of response.textStream) {
      output += chunk;
    }
    
    // Extract tournament details from request
    const lower = request.toLowerCase();
    let gameType = 'General Gaming';
    let tournamentName = 'Gaming Tournament';
    let format = 'Single Elimination';
    let maxParticipants = 16;
    let prizePool = 'TBD';
    
    if (lower.includes('fortnite')) {
      gameType = 'Fortnite';
      tournamentName = 'Fortnite Championship';
    } else if (lower.includes('valorant')) {
      gameType = 'Valorant';
      tournamentName = 'Valorant Tournament';
      maxParticipants = 8;
    } else if (lower.includes('league of legends') || lower.includes('lol')) {
      gameType = 'League of Legends';
      tournamentName = 'LoL Championship';
      maxParticipants = 8;
    } else if (lower.includes('csgo') || lower.includes('counter-strike')) {
      gameType = 'Counter-Strike';
      tournamentName = 'CS Tournament';
      maxParticipants = 8;
    } else if (lower.includes('dota')) {
      gameType = 'Dota 2';
      tournamentName = 'Dota 2 Championship';
      maxParticipants = 8;
    }
    
    if (lower.includes('double elimination')) {
      format = 'Double Elimination';
    } else if (lower.includes('round robin')) {
      format = 'Round Robin';
    } else if (lower.includes('swiss')) {
      format = 'Swiss System';
    }
    
    if (lower.includes('prize') || lower.includes('$')) {
      prizePool = 'Prize pool specified';
    }
    
    const tournamentDetails = {
      tournamentName: tournamentName,
      gameType: gameType,
      format: format,
      maxParticipants: maxParticipants,
      registrationDeadline: 'TBD',
      tournamentId: tournamentId,
      prizePool: prizePool
    };
    
    return {
      response: `Excellent! I'll help you set up a comprehensive tournament. ${output}`,
      tournamentCreated: true,
      tournamentDetails: tournamentDetails,
      nextSteps: [
        'Define detailed tournament rules and regulations',
        'Set up registration system and participant verification',
        'Create tournament bracket structure',
        'Configure game-specific settings and map pools',
        'Establish communication channels for participants'
      ]
    };
  }
};