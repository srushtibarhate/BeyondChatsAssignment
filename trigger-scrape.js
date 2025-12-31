const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/articles/scrape',
  method: 'POST'
};

const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('\n✓ Scraping completed!');
    console.log('\nResponse:');
    console.log(data);
    console.log('\n✓ Now refresh your browser at http://localhost:3000');
  });
});

req.on('error', (error) => {
  console.error('✗ Error:', error.message);
});

console.log('Triggering article scraping...');
req.end();
