# Mastra Frontend Actions Agent: Toggle Game Settings

A Mastra example agent that safely triggers frontend game settings changes (sound & graphics) via structured tool calls. The backend only returns intents; your client applies them.

## Features
- Toggle global, music-only, or sfx-only sound
- Set graphics quality presets (low / medium / high / ultra)
- Optional resolution normalization (1440p → 2560x1440, 4k → 3840x2160)
- Optional FPS cap & vSync flag
- Single tool call per user instruction
- Clarifying questions when intent is ambiguous

## Tools
### toggle-sound (id: `toggle-sound`)
Input:
```
{ enabled: boolean, scope?: "all" | "music" | "sfx" }
```
Output:
```
{ action: "TOGGLE_SOUND", enabled, scope, timestamp }
```

### set-graphics-quality (id: `set-graphics-quality`)
Input:
```
{ quality: "low"|"medium"|"high"|"ultra", resolution?, fpsCap?, vSync? }
```
Output:
```
{ action: "SET_GRAPHICS_QUALITY", quality, resolution?, fpsCap?, vSync?, timestamp }
```

## Project Structure
```
toggle-game-settings/
  package.json
  tsconfig.json
  README.md
  .gitignore
  src/mastra/
    index.ts
    agents/game-settings-agent.ts
    tools/
      toggle-sound-tool.ts
      set-graphics-quality-tool.ts
```

## Install & Run
```bash
npm install
npm run dev
```
Server prints something like:
```
Playground: http://localhost:411X/
API:        http://localhost:411X/api
```

## API Endpoint
POST /api/agents/gameSettingsAgent/generate
Body format:
```
{ "messages": [ { "role": "user", "content": "Mute all sounds" } ] }
```

## Example cURL Calls
Mute all audio:
```bash
curl -s -X POST http://localhost:411X/api/agents/gameSettingsAgent/generate \
 -H 'Content-Type: application/json' \
 -d '{"messages":[{"role":"user","content":"Mute all sounds"}]}'
```

Enable only music:
```bash
curl -s -X POST http://localhost:411X/api/agents/gameSettingsAgent/generate \
 -H 'Content-Type: application/json' \
 -d '{"messages":[{"role":"user","content":"Turn the music back on"}]}'
```

Set graphics:
```bash
curl -s -X POST http://localhost:411X/api/agents/gameSettingsAgent/generate \
 -H 'Content-Type: application/json' \
 -d '{"messages":[{"role":"user","content":"Set graphics to ultra at 1440p and cap to 120fps"}]}'
```

Expected tool result example:
```json
{
  "action": "SET_GRAPHICS_QUALITY",
  "quality": "ultra",
  "resolution": "2560x1440",
  "fpsCap": 120,
  "timestamp": "2025-09-25T00:00:00.000Z"
}
```

## Frontend Integration (Pseudo-code)
```js
function handleResponse(r){
  (r.toolCalls||[]).forEach(call=>{
    const res = call.result;
    if(res.action === 'TOGGLE_SOUND') applySound(res);
    if(res.action === 'SET_GRAPHICS_QUALITY') applyGraphics(res);
  });
}
```

## Behavior Rules Recap
- Short acknowledgement then tool
- Never guess unspecified values
- Ask clarifying question if statement is vague (e.g. "laggy" vs explicit request)
- One tool per message

## Environment
Create .env with:
```
OPENAI_API_KEY=your_key
```

## CometChat Integration
- Provider: Mastra
- Agent ID: gameSettingsAgent
- Endpoint: /api/agents/gameSettingsAgent/generate

## Troubleshooting
- No tool: Check message clarity
- Wrong scope: Ensure prompt contained music/sfx keywords
- Missing fields: Ensure you provided a quality preset

## License
ISC
