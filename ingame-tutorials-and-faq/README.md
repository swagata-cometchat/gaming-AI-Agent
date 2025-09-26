# In-Game Tutorials & FAQs Knowledge Agent

A specialized knowledge agent built with Mastra that provides gaming support, tutorials, and answers to common player questions. The agent helps players understand game mechanics, combat systems, character progression, and troubleshoot common gaming issues.

## Features

- **Gaming Tutorial Support**: Step-by-step guides for combat, character builds, and game mechanics
- **FAQ System**: Answers common player questions about gameplay, equipment, and progression
- **Game Guide Search**: Search through gaming tutorials and documentation
- **Content Ingestion**: Add new gaming content from URLs, files, or direct text
- **Player-Focused**: Specialized instructions for encouraging and supportive gaming assistance
- **Memory**: Maintains conversation context for personalized gaming help

## Quick Start

### Prerequisites

- Node.js 18+ 
- OpenAI API key

### Installation

1. **Install dependencies**:
```bash
npm install --legacy-peer-deps
```

2. **Set up environment variables**:
```bash
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
```

3. **Start the development server**:
```bash
npm run dev
```

The agent will be available at:
- **Playground**: http://localhost:4111/
- **API**: http://localhost:4111/api

## API Endpoints

### Chat with the Gaming Agent
```bash
curl -X POST http://localhost:4111/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "How do I improve my combat skills?", "threadId": "player-session-1"}'
```

### Search Game Guides
```bash
curl -X POST http://localhost:4111/searchGuides \
  -H "Content-Type: application/json" \
  -d '{"query": "combat tutorial", "namespace": "gaming"}'
```

### Ingest New Gaming Content
```bash
curl -X POST http://localhost:4111/ingest \
  -H "Content-Type: application/json" \
  -d '{
    "sources": ["https://example.com/game-guide.pdf"],
    "namespace": "gaming"
  }'
```

## Gaming Content Structure

The agent looks for gaming materials in the `knowledge/gaming/` directory. You can organize materials by:

- Game mechanics (e.g., `combat-tutorial.md`)
- FAQ categories (e.g., `gaming-faq.md`)
- Character guides (e.g., `character-builds.md`)
- Equipment guides (e.g., `weapon-upgrades.md`)

### Sample Gaming Materials Included

- **Combat System Tutorial**: Comprehensive guide covering attack types, defense mechanics, combos, and advanced techniques
- **Gaming FAQ**: Common player questions covering gameplay, equipment, character progression, multiplayer, and technical issues

## Example Queries

The Gaming Tutorial Agent can help with questions like:

- "How do I perform a perfect parry?"
- "What's the best way to build a warrior character?"
- "How do I upgrade my weapons?"
- "My game is running slowly, how can I fix it?"
- "What are the different character classes?"
- "How do multiplayer co-op sessions work?"
- "What happens when I die in the game?"

## Gaming Features

### Combat System Support
- Attack types and timing
- Defense mechanics (block, dodge, parry)
- Combo systems and strategies
- Status effects and counters

### Character Progression
- Class explanations and builds
- Leveling and experience systems
- Skill point allocation
- Equipment and upgrades

### Gameplay Mechanics
- Save systems and checkpoints
- Inventory management
- Crafting and enchantments
- Multiplayer features

### Technical Support
- Performance optimization
- Bug reporting and troubleshooting
- Save file recovery
- Graphics and settings

## Architecture

- **Agent**: Gaming Tutorial specialized agent with encouraging, player-focused instructions
- **Tools**: Game guide retrieval and content ingestion
- **Memory**: LibSQL-based conversation memory for personalized assistance
- **Server**: Route handlers for chat, search, and content management

## Development

### Adding New Gaming Content

1. **Direct file placement**:
   ```bash
   # Add markdown files to knowledge/gaming/
   cp my-game-guide.md knowledge/gaming/
   ```

2. **Using the ingest API**:
   ```bash
   curl -X POST http://localhost:4111/ingest \
     -H "Content-Type: application/json" \
     -d '{"files": ["path/to/game-tutorial.pdf"]}'
   ```

### Testing the Agent

Test the gaming agent with curl commands:

```bash
# Test game guide search
curl -X POST http://localhost:4111/searchGuides \
  -H "Content-Type: application/json" \
  -d '{"query": "combat", "namespace": "gaming"}'

# Test gaming conversation
curl -X POST http://localhost:4111/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "How do I master the combat system?"}'

# Test character progression question
curl -X POST http://localhost:4111/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What are the different character classes and their abilities?"}'
```

## Configuration

The agent uses these default settings:
- **Namespace**: `gaming` (for game tutorials and guides)
- **Model**: OpenAI GPT-4
- **Max Results**: 6 documents per search
- **Memory**: Persistent with LibSQL

## Gaming Support Guidelines

The agent is configured to:
- Provide encouraging and supportive responses to players
- Break down complex techniques into step-by-step instructions
- Suggest practice exercises and safe environments for learning
- Encourage experimentation and skill development
- Maintain a positive, gaming-focused tone
- Reference specific controls, timing, and execution details

## Player Experience Focus

### Beginner-Friendly
- Patient explanations for new players
- Clear, actionable instructions
- Encouragement to practice in safe modes

### Skill Development
- Progressive difficulty suggestions
- Practice challenges and exercises
- Resource management tips

### Troubleshooting
- Performance optimization advice
- Common error solutions
- Bug reporting guidance

## Troubleshooting

### Common Issues

1. **"OpenAI API key is missing"**
   - Set your `OPENAI_API_KEY` in the `.env` file

2. **"No gaming guides found"**
   - Ensure gaming materials are in `knowledge/gaming/`
   - Try broader search terms like "combat" or "character"

3. **404 errors**
   - Check that the development server is running
   - Verify API endpoint paths

### Logs

Check the console output for detailed error information and request processing logs.

## Sample Gaming Content

The agent comes with comprehensive gaming content including:

### Combat Tutorial
- Basic combat mechanics (light, heavy, special attacks)
- Defense systems (block, dodge, parry)
- Combo building and stamina management
- Status effects and enemy weaknesses
- Animation canceling techniques

### Gaming FAQ
- Character progression and leveling
- Equipment rarities and upgrading
- Multiplayer and co-op features
- Technical troubleshooting
- Advanced gameplay tips

## License

ISC

## Keywords

gaming, tutorials, faq, game-guides, mastra, player-support