# 🚀 Quick Start Guide

## Complete Setup in 5 Minutes

### 1. Install Backend Dependencies (2 min)

```bash
cd backend
npm install
```

### 2. Start MongoDB

- **Option A**: MongoDB Compass (GUI) - Just open it
- **Option B**: Command line - Run `mongod`
- **Option C**: MongoDB Atlas (Cloud) - Update `.env` with your connection string

### 3. Install and Run Backend (1 min)

```bash
# Already in backend directory
npm start
```

Backend runs on: http://localhost:5000

### 4. Scrape Articles (30 sec)

Open a new terminal:

```bash
curl -X POST http://localhost:5000/api/articles/scrape
```

### 5. Install Article Updater (1 min)

```bash
cd scraper_script
npm install
```

### 6. Configure OpenAI API Key (30 sec)

1. Get API key from: https://platform.openai.com/api-keys
2. Edit `.env` file in `scraper_script/` folder
3. Replace `your_openai_api_key_here` with your actual key

### 7. Run Article Updater (30 sec)

```bash
# Already in scraper_script directory
npm start
```

### 8. Install and Run Frontend (1 min)

```bash
cd frontend
npm install
npm start
```

Frontend opens automatically at: http://localhost:3000

## ✅ Verification

1. Backend: http://localhost:5000 - Should show API info
2. API Test: http://localhost:5000/api/articles - Should show articles
3. Frontend: http://localhost:3000 - Should show dashboard

## 🎯 Complete Flow Test

1. Visit http://localhost:3000
2. You should see articles in the dashboard
3. Click on an article to view details
4. If article is updated, toggle between Original/Enhanced/Comparison views

## ⚡ One-Line Commands

### Start everything at once (Windows PowerShell):

```powershell
# Terminal 1 - Backend
cd backend; npm install; npm start

# Terminal 2 - Frontend
cd frontend; npm install; npm start

# Terminal 3 - Updater (after getting OpenAI key)
cd scraper_script; npm install; npm start
```

## 🐛 Common Issues

**MongoDB not connecting?**

```bash
# Check if MongoDB is running
mongod --version
```

**Port already in use?**

- Backend: Change `PORT` in `backend/.env`
- Frontend: Change port when prompted (Y)

**OpenAI API error?**

- Verify API key is correct
- Check you have credits
- Free tier has rate limits

**CORS error?**

- Make sure backend is running first
- Check frontend `.env` has correct API URL

## 📱 Test on Mobile

1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Update frontend `.env`: `REACT_APP_API_URL=http://YOUR_IP:5000/api/articles`
3. Open on phone: `http://YOUR_IP:3000`

---

Need help? Check the main [README.md](README.md) for detailed documentation.
