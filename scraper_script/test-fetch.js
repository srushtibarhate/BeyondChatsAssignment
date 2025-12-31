const axios = require('axios');

async function testFetch() {
  try {
    console.log('\n🔄 Testing Article Fetching from API...\n');
    
    const response = await axios.get('http://localhost:5000/api/articles');
    const articles = response.data.data;
    
    console.log(`✅ Successfully fetched ${articles.length} articles from API\n`);
    console.log('Sample articles:\n');
    
    articles.slice(0, 3).forEach((article, i) => {
      console.log(`${i+1}. Title: ${article.title}`);
      console.log(`   URL: ${article.originalUrl}`);
      console.log(`   Updated: ${article.isUpdated ? 'Yes ✅' : 'No ❌'}`);
      console.log('');
    });
    
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n✅ Phase 2 Script is Ready!');
    console.log('\nTo run the full article enhancement:');
    console.log('1. Get OpenAI API key from: https://platform.openai.com/api-keys');
    console.log('2. Edit .env file and add your key');
    console.log('3. Run: npm start');
    console.log('\nThe script will:');
    console.log('  • Search Google for each article');
    console.log('  • Scrape top 2 reference articles');
    console.log('  • Use AI to enhance content');
    console.log('  • Update articles with citations\n');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('\n⚠️  Make sure the backend server is running on port 5000\n');
  }
}

testFetch();
