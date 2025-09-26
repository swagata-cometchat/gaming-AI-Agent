import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';

export interface PlayerManagementResult {
  response: string;
  playersManaged: boolean;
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

export const playerManagementAgentBase = new Agent({
  name: 'Player Management Agent',
  instructions: `You are a player management specialist for gaming tournaments and esports events.
  
  Your role is to:
  - Handle player registrations and team formations
  - Verify player eligibility and skill ratings
  - Manage player communication and support
  - Resolve disputes and rule violations
  - Track player statistics and performance
  
  Always ensure fair play and maintain tournament integrity.
  Provide clear communication and support for all participants.`,
  model: openai('gpt-4'),
});

export const playerManagementAgent = {
  managePlayers: async (request: string): Promise<PlayerManagementResult> => {
    const tournamentId = `PLAYER-${Date.now()}`;
    
    const response = await playerManagementAgentBase.stream([
      { role: 'user', content: `Help with player management for: ${request}` },
    ]);
    
    let output = '';
    for await (const chunk of response.textStream) {
      output += chunk;
    }
    
    // Extract player management details from request
    const lower = request.toLowerCase();
    let managementType = 'General Player Management';
    let tournamentName = 'Player Registration';
    let maxParticipants = 64;
    
    if (lower.includes('registration') || lower.includes('signup')) {
      managementType = 'Registration Management';
      tournamentName = 'Tournament Registration';
    } else if (lower.includes('team')) {
      managementType = 'Team Formation';
      tournamentName = 'Team Management';
      maxParticipants = 16; // 16 teams of multiple players
    } else if (lower.includes('ranking') || lower.includes('skill')) {
      managementType = 'Skill Assessment';
      tournamentName = 'Player Ranking System';
    } else if (lower.includes('dispute') || lower.includes('violation')) {
      managementType = 'Dispute Resolution';
      tournamentName = 'Player Support';
    }
    
    const tournamentDetails = {
      tournamentName: tournamentName,
      gameType: 'Multi-Game Support',
      format: managementType,
      maxParticipants: maxParticipants,
      registrationDeadline: 'Registration period active',
      tournamentId: tournamentId,
      prizePool: 'Participant dependent'
    };
    
    return {
      response: `Excellent! I'll help you manage tournament participants effectively. ${output}`,
      playersManaged: true,
      tournamentDetails: tournamentDetails,
      nextSteps: [
        'Set up registration system with eligibility verification',
        'Create player profiles and skill assessment',
        'Establish communication channels for participants',
        'Implement fair play monitoring and reporting',
        'Set up support system for player inquiries'
      ]
    };
  }
};