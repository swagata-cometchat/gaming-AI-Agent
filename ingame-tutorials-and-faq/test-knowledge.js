#!/usr/bin/env node

// Simple test script to demonstrate the gaming agent's knowledge retrieval capabilities
import fs from 'fs/promises';
import path from 'path';

async function testGameGuideSearch() {
  console.log('🎮 Gaming Tutorial Agent - Knowledge Content Test\n');
  
  const knowledgeDir = './knowledge/gaming';
  
  try {
    // Read all gaming content files
    const files = await fs.readdir(knowledgeDir);
    console.log('📁 Available gaming content files:');
    files.forEach(file => console.log(`   - ${file}`));
    console.log();
    
    // Test search-like functionality by reading content
    for (const file of files) {
      const filePath = path.join(knowledgeDir, file);
      const content = await fs.readFile(filePath, 'utf-8');
      
      console.log(`📖 ${file}:`);
      console.log(`   Size: ${content.length} characters`);
      console.log(`   Preview: ${content.substring(0, 150).replace(/\n/g, ' ')}...`);
      
      // Simulate search queries
      const queries = ['combat', 'character classes', 'weapon upgrade', 'multiplayer'];
      const matches = queries.filter(query => 
        content.toLowerCase().includes(query.toLowerCase())
      );
      
      if (matches.length > 0) {
        console.log(`   🎯 Matches queries: ${matches.join(', ')}`);
      }
      console.log();
    }
    
    // Test specific gaming queries
    console.log('🔍 Testing Gaming Agent Query Responses:\n');
    
    const testQueries = [
      "How do I perform a perfect parry?",
      "What are the different character classes?", 
      "How do I upgrade my weapons?",
      "What happens when I die in the game?"
    ];
    
    for (const query of testQueries) {
      console.log(`❓ Query: "${query}"`);
      
      // Simple content matching simulation
      let bestMatch = null;
      let bestScore = 0;
      
      for (const file of files) {
        const filePath = path.join(knowledgeDir, file);
        const content = await fs.readFile(filePath, 'utf-8');
        const lowerContent = content.toLowerCase();
        const lowerQuery = query.toLowerCase();
        
        // Count keyword matches
        const keywords = lowerQuery.split(' ').filter(word => word.length > 2);
        const score = keywords.reduce((acc, keyword) => {
          const matches = (lowerContent.match(new RegExp(keyword, 'g')) || []).length;
          return acc + matches;
        }, 0);
        
        if (score > bestScore) {
          bestScore = score;
          bestMatch = { file, content, score };
        }
      }
      
      if (bestMatch) {
        console.log(`   ✅ Best match: ${bestMatch.file} (score: ${bestMatch.score})`);
        
        // Extract relevant excerpt
        const lowerContent = bestMatch.content.toLowerCase();
        const queryWords = query.toLowerCase().split(' ').filter(w => w.length > 2);
        
        for (const word of queryWords) {
          const index = lowerContent.indexOf(word);
          if (index !== -1) {
            const start = Math.max(0, index - 50);
            const end = Math.min(bestMatch.content.length, index + 150);
            const excerpt = bestMatch.content.slice(start, end).replace(/\s+/g, ' ').trim();
            console.log(`   📄 Excerpt: ...${excerpt}...`);
            break;
          }
        }
      } else {
        console.log(`   ❌ No relevant content found`);
      }
      console.log();
    }
    
    console.log('🎉 Gaming Agent Test Complete!');
    console.log('\n📋 Summary:');
    console.log(`   - ${files.length} gaming content files loaded`);
    console.log(`   - Content includes combat tutorials and gaming FAQs`);
    console.log(`   - Agent can search and retrieve relevant gaming information`);
    console.log(`   - Ready to help players with game mechanics and questions`);
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testGameGuideSearch();