import { gameGuideRetriever } from './src/mastra/tools/game-guide-retriever.js';

async function testGameGuideRetriever() {
  console.log('🎮 Testing Gaming Tutorial Agent - Game Guide Retriever Tool\n');
  
  try {
    // Test 1: Search for combat information
    console.log('Test 1: Searching for "combat system"...');
    const combatResult = await gameGuideRetriever.execute({ 
      query: 'combat system', 
      namespace: 'gaming' 
    });
    
    console.log('✅ Combat search results:');
    console.log(`- Found ${combatResult.results?.length || 0} results`);
    if (combatResult.results?.length > 0) {
      combatResult.results.forEach((result, index) => {
        console.log(`  ${index + 1}. File: ${result.file}`);
        console.log(`     Score: ${result.score}`);
        console.log(`     Excerpt: ${result.excerpt.substring(0, 100)}...`);
      });
    }
    console.log();
    
    // Test 2: Search for character classes
    console.log('Test 2: Searching for "character classes"...');
    const classResult = await gameGuideRetriever.execute({ 
      query: 'character classes', 
      namespace: 'gaming' 
    });
    
    console.log('✅ Character classes search results:');
    console.log(`- Found ${classResult.results?.length || 0} results`);
    if (classResult.results?.length > 0) {
      classResult.results.forEach((result, index) => {
        console.log(`  ${index + 1}. File: ${result.file}`);
        console.log(`     Score: ${result.score}`);
        console.log(`     Excerpt: ${result.excerpt.substring(0, 100)}...`);
      });
    }
    console.log();
    
    // Test 3: Search for equipment information
    console.log('Test 3: Searching for "weapon upgrade"...');
    const weaponResult = await gameGuideRetriever.execute({ 
      query: 'weapon upgrade', 
      namespace: 'gaming' 
    });
    
    console.log('✅ Weapon upgrade search results:');
    console.log(`- Found ${weaponResult.results?.length || 0} results`);
    if (weaponResult.results?.length > 0) {
      weaponResult.results.forEach((result, index) => {
        console.log(`  ${index + 1}. File: ${result.file}`);
        console.log(`     Score: ${result.score}`);
        console.log(`     Excerpt: ${result.excerpt.substring(0, 100)}...`);
      });
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testGameGuideRetriever();