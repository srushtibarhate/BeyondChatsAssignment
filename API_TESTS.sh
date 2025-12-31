# Test API Endpoints

# 1. Test if backend is running
curl http://localhost:5000/

# 2. Get all articles
curl http://localhost:5000/api/articles

# 3. Scrape articles from BeyondChats
curl -X POST http://localhost:5000/api/articles/scrape

# 4. Get a specific article (replace ID)
curl http://localhost:5000/api/articles/YOUR_ARTICLE_ID

# 5. Update an article (replace ID)
curl -X PUT http://localhost:5000/api/articles/YOUR_ARTICLE_ID \
  -H "Content-Type: application/json" \
  -d '{"isUpdated": true}'

# 6. Delete an article (replace ID)
curl -X DELETE http://localhost:5000/api/articles/YOUR_ARTICLE_ID
