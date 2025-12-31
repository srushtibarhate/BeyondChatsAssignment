# 🚀 Deployment Guide

## Backend Deployment (Render.com - Free)

### Step 1: Prepare Backend

1. Make sure your code is pushed to GitHub
2. Create `Procfile` in backend folder (if needed)

### Step 2: Deploy to Render

1. Go to https://render.com
2. Sign up/Login with GitHub
3. Click "New +" → "Web Service"
4. Connect your repository
5. Configure:
   - **Name**: beyondchats-backend
   - **Root Directory**: backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Add Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `NODE_ENV`: production
7. Click "Create Web Service"

### MongoDB Atlas Setup

1. Go to https://mongodb.com/cloud/atlas
2. Create free cluster
3. Create database user
4. Whitelist all IPs: `0.0.0.0/0`
5. Get connection string
6. Update in Render environment variables

## Frontend Deployment (Vercel - Free)

### Step 1: Prepare Frontend

Update `.env.production` in frontend folder:

```env
REACT_APP_API_URL=https://your-backend.onrender.com/api/articles
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com
2. Sign up/Login with GitHub
3. Click "Add New" → "Project"
4. Import your repository
5. Configure:
   - **Framework Preset**: Create React App
   - **Root Directory**: frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: build
6. Add Environment Variable:
   - `REACT_APP_API_URL`: Your Render backend URL
7. Click "Deploy"

## Alternative: Frontend on Netlify

1. Go to https://netlify.com
2. Drag & drop the `frontend/build` folder
3. Or connect GitHub repository
4. Set build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
   - **Base directory**: `frontend`
5. Add environment variables
6. Deploy

## Article Updater Script

Since the updater script needs to run periodically:

### Option 1: Cron Job (Recommended)

Deploy as a separate web service on Render:

1. Modify `scraper_script/index.js` to run as HTTP endpoint
2. Deploy to Render
3. Use a cron service to trigger it:
   - https://cron-job.org (Free)
   - Set schedule: Daily at specific time

### Option 2: GitHub Actions

Create `.github/workflows/update-articles.yml`:

```yaml
name: Update Articles
on:
  schedule:
    - cron: "0 0 * * *" # Daily at midnight
  workflow_dispatch: # Manual trigger

jobs:
  update:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: "16"
      - run: cd scraper_script && npm install
      - run: cd scraper_script && npm start
        env:
          BACKEND_API_URL: ${{ secrets.BACKEND_API_URL }}
          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
```

### Option 3: Run Locally

Keep running the script on your local machine as needed.

## Environment Variables Summary

### Backend (Render)

```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/beyondchats
NODE_ENV=production
```

### Frontend (Vercel/Netlify)

```
REACT_APP_API_URL=https://your-backend.onrender.com/api/articles
```

### Updater Script (GitHub Actions Secrets)

```
BACKEND_API_URL=https://your-backend.onrender.com/api/articles
OPENAI_API_KEY=sk-...
```

## Post-Deployment Checklist

- [ ] Backend is accessible
- [ ] MongoDB connection works
- [ ] CORS is configured for frontend URL
- [ ] Frontend can fetch articles
- [ ] API endpoints work correctly
- [ ] Updater script can update articles
- [ ] Mobile responsive design works
- [ ] HTTPS is enabled

## Update README with Live Links

After deployment, update the README.md:

```markdown
## 🌐 Live Demo

- **Frontend**: https://your-app.vercel.app
- **Backend API**: https://your-backend.onrender.com
- **API Docs**: https://your-backend.onrender.com/api/articles
```

## Testing Deployed Application

1. Visit frontend URL
2. Check if articles load
3. Click on an article
4. Test view toggle (Original/Enhanced/Comparison)
5. Check references section
6. Test on mobile device

## Monitoring & Logs

### Render (Backend)

- Go to your service dashboard
- Click "Logs" tab
- Monitor for errors

### Vercel (Frontend)

- Go to deployment
- Click on deployment URL
- Check browser console for errors

## Cost Estimation

- **MongoDB Atlas**: Free (512MB)
- **Render**: Free tier (750 hours/month)
- **Vercel**: Free tier (100GB bandwidth)
- **OpenAI API**: Pay per use (~$0.002 per 1K tokens)

**Total**: Free except OpenAI API usage

## Domain Setup (Optional)

### Custom Domain for Frontend

1. Buy domain from Namecheap/GoDaddy
2. In Vercel: Settings → Domains
3. Add your domain
4. Update DNS records as instructed

### Custom Domain for Backend

1. In Render: Settings → Custom Domains
2. Add your domain
3. Update DNS with CNAME record

## SSL/HTTPS

Both Vercel and Render provide free SSL certificates automatically.

## Troubleshooting Deployment

### Backend won't start

- Check logs in Render
- Verify environment variables
- Ensure MongoDB connection string is correct

### Frontend shows CORS error

- Update CORS in `backend/server.js`:

```javascript
app.use(
  cors({
    origin: "https://your-frontend.vercel.app",
  })
);
```

### Build fails

- Check Node version matches
- Verify all dependencies in package.json
- Check build logs

## Performance Optimization

1. **Frontend**:

   - Enable Vercel CDN
   - Implement lazy loading
   - Optimize images

2. **Backend**:

   - Add Redis caching
   - Implement rate limiting
   - Use MongoDB indexes

3. **Database**:
   - Create indexes on frequently queried fields
   - Monitor query performance

## Security Best Practices

1. Never commit `.env` files
2. Use environment variables for all secrets
3. Implement rate limiting
4. Validate all inputs
5. Use HTTPS only
6. Keep dependencies updated

---

**Need help?** Check the deployment platform docs:

- Render: https://render.com/docs
- Vercel: https://vercel.com/docs
- MongoDB Atlas: https://docs.atlas.mongodb.com

---

Good luck with your deployment! 🚀
