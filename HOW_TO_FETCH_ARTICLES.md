# How to Fetch Articles - Quick Guide

## 📖 Current Setup

Your BeyondChats application is now ready with:

- ✅ Backend API running on http://localhost:5000
- ✅ Frontend running on http://localhost:3000
- ✅ MongoDB connected and storing articles
- ✅ 1 article already scraped

## 🔄 How to Fetch More Articles

### Method 1: Using the Frontend (Easiest)

1. Open your browser at http://localhost:3000
2. Click the **"🔄 Scrape More Articles"** button at the top
3. Wait for the scraping to complete
4. Articles will automatically refresh and display

### Method 2: Using API Directly

**PowerShell:**

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/articles/scrape" -Method POST
```

**Node.js:**

```bash
node trigger-scrape.js
```

### Method 3: Using Browser

Simply visit: http://localhost:5000/api/articles/scrape in your browser

## 📥 View All Articles

### In Frontend:

- Visit http://localhost:3000
- All articles are displayed in cards
- Click any article to view details

### Using API:

**Get all articles:**

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/articles" -Method GET
```

**Get specific article:**

```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/articles/ARTICLE_ID" -Method GET
```

## 🎯 Available API Endpoints

| Method | Endpoint             | Description                      |
| ------ | -------------------- | -------------------------------- |
| GET    | /api/articles        | Get all articles                 |
| GET    | /api/articles/:id    | Get single article by ID         |
| POST   | /api/articles        | Create new article               |
| POST   | /api/articles/scrape | Scrape articles from BeyondChats |
| PUT    | /api/articles/:id    | Update article                   |
| DELETE | /api/articles/:id    | Delete article                   |

## 🤖 Phase 2: AI Article Enhancement

To enhance articles with AI (requires OpenAI API key):

1. Navigate to scraper_script folder:

```bash
cd scraper_script
npm install
```

2. Create .env file with your OpenAI key:

```
OPENAI_API_KEY=your_key_here
```

3. Run the updater:

```bash
node index.js
```

This will:

- Search Google for related content
- Use AI to enhance articles
- Add citations and references
- Update articles in database

## 📊 Article Data Structure

Each article contains:

- **title**: Article headline
- **content**: Original scraped content
- **originalUrl**: Source URL
- **isUpdated**: Whether AI enhanced
- **updatedContent**: AI-enhanced version
- **references**: Citation links
- **scrapedAt**: When it was scraped
- **createdAt/updatedAt**: Timestamps

## 🔍 Example: Viewing Articles

**Check how many articles you have:**

```powershell
$articles = Invoke-RestMethod -Uri "http://localhost:5000/api/articles"
Write-Host "Total: $($articles.data.Count) articles"
$articles.data | ForEach-Object { Write-Host "- $($_.title)" }
```

**View article details:**

```powershell
$article = Invoke-RestMethod -Uri "http://localhost:5000/api/articles/ARTICLE_ID"
$article.data
```

## 🚀 Pro Tips

1. **Scrape regularly** to get fresh content
2. **Use the frontend** for the best viewing experience
3. **Run Phase 2 updater** to enhance articles with AI
4. **Check MongoDB** to verify data persistence
5. **Use the API** for integration with other tools

## 🆘 Troubleshooting

**No articles showing?**

- Click "Scrape More Articles" button
- Check backend is running (http://localhost:5000)
- Check MongoDB is running
- Look at browser console for errors

**Frontend not loading?**

- Verify it's running on port 3000
- Check terminal for React compilation errors
- Try clearing browser cache

**Backend errors?**

- Check MongoDB connection
- Verify port 5000 is not in use
- Check backend terminal for error messages

## 📱 Next Steps

1. ✅ Scrape more articles using the button
2. ⚡ Set up Phase 2 for AI enhancement
3. 🎨 Customize the frontend styling
4. 🚀 Deploy to production
5. 📝 Add more features as needed

---

**Need Help?** Check the other documentation files:

- README.md - Full project overview
- QUICKSTART.md - Quick setup guide
- DEPLOYMENT.md - Production deployment
- TESTING.md - API testing guide
