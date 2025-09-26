import express from 'express';
import { gamingTutorialAgent } from './src/mastra/agents/gaming-tutorial-agent.js';
import { gameGuideRetriever } from './src/mastra/tools/game-guide-retriever.js';

const app = express();
app.use(express.json());

// Test route for the gaming agent
app.post('/chat', async (req, res) => {
  try {
    const { message, threadId } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const result = await gamingTutorialAgent.generate(message, {
      threadId: threadId || `gaming-session-${Date.now()}`,
    });
    
    res.json({
      success: true,
      response: result.text,
      threadId: result.threadId || threadId,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || 'Internal server error' 
    });
  }
});

// Test route for game guide search
app.post('/searchGuides', async (req, res) => {
  try {
    const { query, maxResults = 6, namespace = 'gaming' } = req.body;
    
    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    const result = await gameGuideRetriever.execute({ query, maxResults, namespace });
    
    res.json({
      success: true,
      query,
      namespace,
      results: result.results || [],
      sources: result.sources || [],
      info: result.info,
      error: result.error
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || 'Internal server error' 
    });
  }
});

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Gaming Tutorial Agent is running!' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Gaming Tutorial Agent server running on port ${PORT}`);
});