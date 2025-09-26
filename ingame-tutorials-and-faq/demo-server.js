import express from 'express';
import fs from 'fs/promises';
import path from 'path';

const app = express();
app.use(express.json());

// Simulate the game guide retriever functionality
async function searchGameGuides(query, namespace = 'gaming') {
  const knowledgeDir = `./knowledge/${namespace}`;
  
  try {
    const files = await fs.readdir(knowledgeDir);
    const results = [];
    
    for (const file of files) {
      if (!file.endsWith('.md')) continue;
      
      const filePath = path.join(knowledgeDir, file);
      const content = await fs.readFile(filePath, 'utf-8');
      const lowerContent = content.toLowerCase();
      const lowerQuery = query.toLowerCase();
      
      // Simple scoring based on keyword matches
      const keywords = lowerQuery.split(' ').filter(word => word.length > 2);
      const score = keywords.reduce((acc, keyword) => {
        const matches = (lowerContent.match(new RegExp(keyword, 'g')) || []).length;
        return acc + matches;
      }, 0);
      
      if (score > 0) {
        // Find excerpt around first match
        let excerpt = content.substring(0, 180);
        for (const keyword of keywords) {
          const index = lowerContent.indexOf(keyword);
          if (index !== -1) {
            const start = Math.max(0, index - 50);
            const end = Math.min(content.length, index + 130);
            excerpt = content.slice(start, end);
            break;
          }
        }
        
        results.push({
          file,
          excerpt: excerpt.replace(/\s+/g, ' ').trim(),
          score,
          matchIndex: 0,
          occurrences: score,
          tokenMatches: keywords.length
        });
      }
    }
    
    results.sort((a, b) => b.score - a.score);
    return { results, sources: results.map(r => r.file), query, namespace };
    
  } catch (error) {
    return { results: [], error: error.message };
  }
}

// Gaming chat simulation
async function generateGamingResponse(message) {
  const searchResult = await searchGameGuides(message);
  
  if (searchResult.results.length === 0) {
    return "I couldn't find specific information about that in the gaming guides. Try asking about combat, character classes, equipment, or multiplayer features!";
  }
  
  const bestMatch = searchResult.results[0];
  return `Based on the gaming guides, here's what I found:\n\n${bestMatch.excerpt}\n\nSource: ${bestMatch.file}`;
}

// API Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Gaming Tutorial Agent API is running!', 
    endpoints: ['/chat', '/searchGuides'] 
  });
});

app.post('/chat', async (req, res) => {
  try {
    const { message, threadId } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await generateGamingResponse(message);
    
    res.json({
      success: true,
      response,
      threadId: threadId || `gaming-session-${Date.now()}`,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

app.post('/searchGuides', async (req, res) => {
  try {
    const { query, maxResults = 6, namespace = 'gaming' } = req.body;
    
    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    const result = await searchGameGuides(query, namespace);
    
    res.json({
      success: true,
      query,
      namespace,
      results: result.results.slice(0, maxResults),
      sources: result.sources,
      info: result.info,
      error: result.error
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🎮 Gaming Tutorial Agent server running on port ${PORT}`);
  console.log(`📡 Test with: curl http://localhost:${PORT}/`);
});