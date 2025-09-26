import express from 'express';

const app = express();
app.use(express.json());

// Simple tournament coordinator logic without complex imports
class SimpleTournamentCoordinator {
  async coordinateTournament(request, organizer) {
    const lower = request.toLowerCase();
    let routedTo = 'tournament-setup';
    let coordinationType = 'setup';
    let gameType = 'General Gaming';
    let tournamentName = 'Gaming Tournament';
    let format = 'Single Elimination';
    let maxParticipants = 16;
    
    // Route based on keywords
    if (lower.includes('schedule') || lower.includes('bracket') || lower.includes('match')) {
      routedTo = 'match-scheduling';
      coordinationType = 'scheduling';
      tournamentName = 'Tournament Schedule';
    } else if (lower.includes('player') || lower.includes('registration') || lower.includes('team')) {
      routedTo = 'player-management';
      coordinationType = 'player-management';
      tournamentName = 'Player Management';
    } else if (lower.includes('live') || lower.includes('stream') || lower.includes('broadcast')) {
      routedTo = 'live-tournament';
      coordinationType = 'live-operations';
      tournamentName = 'Live Tournament';
    } else if (lower.includes('results') || lower.includes('score') || lower.includes('standings')) {
      routedTo = 'results-tracking';
      coordinationType = 'results';
      tournamentName = 'Results Tracking';
    }
    
    // Detect game type
    if (lower.includes('valorant')) {
      gameType = 'Valorant';
      tournamentName = 'Valorant Tournament';
      maxParticipants = 8;
    } else if (lower.includes('league') || lower.includes('lol')) {
      gameType = 'League of Legends';
      tournamentName = 'LoL Championship';
      maxParticipants = 8;
    } else if (lower.includes('csgo') || lower.includes('counter-strike')) {
      gameType = 'Counter-Strike';
      tournamentName = 'CS Tournament';
      maxParticipants = 8;
    } else if (lower.includes('fortnite')) {
      gameType = 'Fortnite';
      tournamentName = 'Fortnite Championship';
      maxParticipants = 100;
    }
    
    // Detect format
    if (lower.includes('double elimination')) {
      format = 'Double Elimination';
    } else if (lower.includes('round robin')) {
      format = 'Round Robin';
    } else if (lower.includes('swiss')) {
      format = 'Swiss System';
    }
    
    const tournamentId = `TOURNAMENT-${Date.now()}`;
    
    return {
      response: `Perfect! I'll help you coordinate your ${gameType} tournament. ${this.getSpecializedResponse(routedTo, request)}`,
      routedTo,
      actionTaken: true,
      tournamentDetails: {
        tournamentName,
        gameType,
        format,
        maxParticipants,
        registrationDeadline: 'TBD',
        tournamentId,
        prizePool: lower.includes('prize') || lower.includes('$') ? 'Prize pool specified' : 'TBD'
      },
      coordinationType,
      nextSteps: this.getNextSteps(routedTo)
    };
  }
  
  getSpecializedResponse(routedTo, request) {
    switch (routedTo) {
      case 'tournament-setup':
        return 'I\'ll help you create a comprehensive tournament structure with proper rules, registration systems, and competitive formats. This includes setting up brackets, defining game-specific settings, and establishing clear tournament guidelines.';
      case 'match-scheduling':
        return 'I\'ll assist with creating an optimized match schedule that considers player availability, time zones, and fair bracket progression. This includes seeding, referee assignments, and contingency planning.';
      case 'player-management':
        return 'I\'ll help manage all participant-related aspects including registrations, team formations, eligibility verification, and player support throughout the tournament.';
      case 'live-tournament':
        return 'I\'ll coordinate real-time tournament operations including streaming setup, technical issue resolution, match monitoring, and live communication management.';
      case 'results-tracking':
        return 'I\'ll help track match outcomes, generate live standings, create tournament statistics, and prepare comprehensive final reports and leaderboards.';
      default:
        return 'I\'ll provide comprehensive tournament coordination support.';
    }
  }
  
  getNextSteps(routedTo) {
    switch (routedTo) {
      case 'tournament-setup':
        return [
          'Define detailed tournament rules and regulations',
          'Set up registration system and participant verification',
          'Create tournament bracket structure',
          'Configure game-specific settings and map pools',
          'Establish communication channels for participants'
        ];
      case 'match-scheduling':
        return [
          'Generate tournament bracket with seeding',
          'Schedule match times with proper intervals',
          'Assign referees and moderators to matches',
          'Set up streaming and broadcast schedule',
          'Create backup plans for technical issues'
        ];
      case 'player-management':
        return [
          'Set up registration system with eligibility verification',
          'Create player profiles and skill assessment',
          'Establish communication channels for participants',
          'Implement fair play monitoring and reporting',
          'Set up support system for player inquiries'
        ];
      case 'live-tournament':
        return [
          'Monitor active matches and player status',
          'Coordinate with referees and technical staff',
          'Manage streaming and broadcast operations',
          'Handle real-time issues and rule enforcement',
          'Maintain communication with participants and audience'
        ];
      case 'results-tracking':
        return [
          'Set up automated score tracking system',
          'Create live leaderboards and standings',
          'Generate tournament statistics and analytics',
          'Prepare final results and championship reports',
          'Distribute prizes and awards to winners'
        ];
      default:
        return ['Continue with tournament coordination'];
    }
  }
}

const tournamentCoordinator = new SimpleTournamentCoordinator();

app.post('/tournament', async (req, res) => {
  try {
    const { request, organizer } = req.body;
    
    if (!request) {
      return res.status(400).json({ error: 'Request is required' });
    }
    
    const result = await tournamentCoordinator.coordinateTournament(request, organizer);
    
    res.json({
      success: true,
      ...result
    });
  } catch (error) {
    console.error('Tournament coordination error:', error);
    res.status(500).json({ 
      error: 'Failed to coordinate tournament',
      message: error.message 
    });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'Tournament Coordinator Agent is running!' });
});

app.get('/', (req, res) => {
  res.json({
    message: 'Tournament Coordinator Agent API',
    endpoints: {
      'POST /tournament': 'Coordinate tournament activities',
      'GET /health': 'Health check',
      'GET /': 'API information'
    },
    example: {
      request: 'POST /tournament',
      body: {
        request: 'Create a Valorant tournament with 16 teams',
        organizer: 'Tournament Admin'
      }
    },
    specializations: [
      'tournament-setup: Create tournaments, rules, formats',
      'match-scheduling: Brackets, timing, seeding',
      'player-management: Registration, teams, support',
      'live-tournament: Real-time operations, streaming',
      'results-tracking: Scores, standings, analytics'
    ]
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Tournament Coordinator Agent running on port ${PORT}`);
  console.log(`Health check: curl http://localhost:${PORT}/health`);
  console.log(`Test command: curl -X POST http://localhost:${PORT}/tournament -H "Content-Type: application/json" -d '{"request":"Create a Valorant tournament","organizer":"Admin"}'`);
});