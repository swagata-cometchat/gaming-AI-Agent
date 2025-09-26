# Tournament Coordinator Agent

A comprehensive AI-powered tournament coordinator agent built with Mastra that helps organize, manage, and run gaming tournaments and esports competitions. This agent provides specialized coordination for tournament setup, match scheduling, player management, live operations, and results tracking.

## 🏆 Features

The Tournament Coordinator Agent consists of 5 specialized agents that handle different aspects of tournament management:

### 🎮 Tournament Setup Agent
- Create tournament brackets and formats (single elimination, double elimination, round-robin, Swiss)
- Set up registration systems and participant limits
- Define tournament rules, formats, and prize structures
- Configure game-specific settings and map pools
- Establish tournament timelines and deadlines

### 📅 Match Scheduling Agent
- Generate tournament brackets with proper seeding
- Schedule match times with consideration for time zones
- Manage bracket progression and match flow
- Assign referees and moderators to matches
- Create backup plans for technical issues

### 👥 Player Management Agent
- Handle player registrations and team formations
- Verify player eligibility and skill ratings
- Manage player communication and support
- Resolve disputes and rule violations
- Track player statistics and performance

### 🔴 Live Tournament Agent
- Monitor active matches and player status in real-time
- Coordinate streaming and broadcast operations
- Handle technical issues and rule enforcement
- Manage match pauses, delays, and disconnections
- Maintain communication during active competition

### 📊 Results Tracking Agent
- Track match scores and player statistics
- Generate live leaderboards and standings
- Create tournament analytics and reports
- Manage final results and championship outcomes
- Handle prize distribution coordination

## 🎯 Supported Games

The agent is optimized for popular esports titles including:
- **Valorant** - Tactical 5v5 matches, Best of 3 format
- **League of Legends** - MOBA championships, Best of 5 format
- **Counter-Strike** - FPS tournaments, Best of 3 format
- **Dota 2** - Strategic competitions with complex brackets
- **Fortnite** - Battle royale tournaments with custom scoring
- **General Gaming** - Flexible format for any competitive game

## 🚀 Quick Start

### Prerequisites
- Node.js >= 20.9.0
- OpenAI API key (for AI agent functionality)

### Installation
```bash
# Clone or navigate to the tournament coordinator directory
cd tournament-coordinator-agent

# Install dependencies
npm install --legacy-peer-deps

# Set up environment variables
echo "OPENAI_API_KEY=your_openai_api_key_here" > .env.development
```

### Running the Agent
```bash
# Start the development server (Mastra)
npm run dev

# Alternative: Start the test server (Express)
node server.js
```

## 📚 API Usage

### Test Server Endpoints (Express)
When running `node server.js`, the following endpoints are available:

#### `GET /` - API Information
```bash
curl http://localhost:3001/
```

#### `GET /health` - Health Check
```bash
curl http://localhost:3001/health
```

#### `POST /tournament` - Coordinate Tournament Activities
```bash
curl -X POST http://localhost:3001/tournament \
  -H "Content-Type: application/json" \
  -d '{
    "request": "Create a Valorant tournament with 16 teams",
    "organizer": "Tournament Admin"
  }'
```

### Example Requests

#### Tournament Setup
```bash
curl -X POST http://localhost:3001/tournament \
  -H "Content-Type: application/json" \
  -d '{
    "request": "Setup a double elimination League of Legends tournament with $5000 prize pool",
    "organizer": "Esports League"
  }'
```

#### Match Scheduling
```bash
curl -X POST http://localhost:3001/tournament \
  -H "Content-Type: application/json" \
  -d '{
    "request": "Schedule matches for Valorant tournament bracket with seeding",
    "organizer": "Tournament Director"
  }'
```

#### Player Management
```bash
curl -X POST http://localhost:3001/tournament \
  -H "Content-Type: application/json" \
  -d '{
    "request": "Handle player registrations and team formation for CS:GO tournament",
    "organizer": "Admin"
  }'
```

#### Live Tournament Operations
```bash
curl -X POST http://localhost:3001/tournament \
  -H "Content-Type: application/json" \
  -d '{
    "request": "Manage live tournament streaming and technical issues",
    "organizer": "Broadcast Team"
  }'
```

#### Results Tracking
```bash
curl -X POST http://localhost:3001/tournament \
  -H "Content-Type: application/json" \
  -d '{
    "request": "Track tournament results and generate final leaderboard",
    "organizer": "Results Manager"
  }'
```

## 🤖 Agent Response Format

Each request returns a structured response with:

```json
{
  "success": true,
  "response": "Detailed AI-generated response",
  "routedTo": "tournament-setup|match-scheduling|player-management|live-tournament|results-tracking",
  "actionTaken": true,
  "tournamentDetails": {
    "tournamentName": "Valorant Championship",
    "gameType": "Valorant",
    "format": "Single Elimination",
    "maxParticipants": 16,
    "registrationDeadline": "TBD",
    "tournamentId": "TOURNAMENT-1234567890",
    "prizePool": "Prize pool specified"
  },
  "coordinationType": "setup|scheduling|player-management|live-operations|results",
  "nextSteps": [
    "Define detailed tournament rules and regulations",
    "Set up registration system and participant verification",
    "Create tournament bracket structure"
  ]
}
```

## 🏗️ Architecture

The Tournament Coordinator Agent uses a multi-agent architecture:

```
Tournament Coordinator Agent (Main Router)
├── Tournament Setup Agent (Rules, Registration, Formats)
├── Match Scheduling Agent (Brackets, Timing, Seeding)
├── Player Management Agent (Registration, Teams, Support)
├── Live Tournament Agent (Real-time, Streaming, Issues)
└── Results Tracking Agent (Scores, Stats, Leaderboards)
```

### Key Components:
- **Agents**: AI-powered specialists for different tournament aspects
- **Tools**: Structured interfaces for agent capabilities
- **Workflows**: Step-by-step tournament coordination processes
- **Memory**: Tournament data persistence and context retention

## 🎮 Tournament Types Supported

### Format Options:
- **Single Elimination**: Fast, direct elimination format
- **Double Elimination**: Players get second chances
- **Round Robin**: Everyone plays everyone
- **Swiss System**: Balanced competitive matches
- **Custom Formats**: Flexible tournament structures

### Participant Scales:
- **Small Tournaments**: 4-16 participants
- **Medium Tournaments**: 32-64 participants  
- **Large Championships**: 128+ participants
- **Team-based**: Multiple team formats (5v5, 6v6, etc.)

## 🔧 Development

### Project Structure
```
tournament-coordinator-agent/
├── src/
│   ├── index.ts                    # Main entry point
│   └── mastra/
│       ├── index.ts               # Mastra configuration
│       ├── agents/                # AI agents
│       │   ├── tournament-coordinator-agent.ts
│       │   ├── tournament-setup-agent.ts
│       │   ├── match-scheduling-agent.ts
│       │   ├── player-management-agent.ts
│       │   └── live-tournament-agent.ts
│       ├── tools/                 # Agent tools
│       │   └── tournament-coordinator-tool.ts
│       └── workflows/             # Coordination workflows
│           └── tournament-coordinator-workflow.ts
├── server.js                      # Test server (Express)
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

### Custom Agent Development
To extend the tournament coordinator with new capabilities:

1. Create new specialized agents in `src/mastra/agents/`
2. Add routing logic in `tournament-coordinator-agent.ts`
3. Create corresponding tools in `src/mastra/tools/`
4. Update workflows in `src/mastra/workflows/`

## 🌟 Use Cases

### Esports Organizations
- Professional tournament management
- Multi-game championship coordination
- Sponsor integration and branding
- Player contract and eligibility management

### Gaming Communities
- Community tournament organization
- Casual competition coordination
- Local gaming event management
- Discord/social platform integration

### Educational Institutions
- University esports programs
- Student tournament coordination
- Academic gaming competitions
- Cross-school championships

### Content Creators
- Streaming tournament coordination
- Viewer participation events
- Community engagement tournaments
- Content creation workflows

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/tournament-enhancement`)
3. Implement your tournament coordination improvements
4. Add tests for new agent capabilities
5. Submit a pull request with detailed descriptions

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 🙋 Support

For tournament coordination support and questions:
- Check the API documentation above
- Review example curl commands for testing
- Examine agent response formats
- Test different tournament scenarios

## 🎯 Roadmap

- [ ] Advanced tournament analytics and insights
- [ ] Integration with popular gaming platforms
- [ ] Multi-language tournament support
- [ ] Advanced streaming and broadcast features
- [ ] Tournament sponsorship and monetization tools
- [ ] Mobile app integration for participants
- [ ] Real-time tournament notifications
- [ ] Advanced fraud detection and fair play monitoring

---

Built with ❤️ using [Mastra](https://mastra.ai) - The AI Agent Framework