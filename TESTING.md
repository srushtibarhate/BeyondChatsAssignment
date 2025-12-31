# 🧪 Testing Guide

## Manual Testing Checklist

### Phase 1: Backend API Testing

#### 1. Test Server Start

```bash
cd backend
npm start
```

**Expected**: Server starts on port 5000, MongoDB connects

#### 2. Test Root Endpoint

```bash
curl http://localhost:5000
```

**Expected**: JSON response with API documentation

#### 3. Test Article Scraping

```bash
curl -X POST http://localhost:5000/api/articles/scrape
```

**Expected**:

- Status: 201
- Returns array of 5 scraped articles
- Articles saved to MongoDB

#### 4. Test Get All Articles

```bash
curl http://localhost:5000/api/articles
```

**Expected**:

- Status: 200
- Returns all articles
- Each article has: title, content, originalUrl, timestamps

#### 5. Test Get Single Article

```bash
curl http://localhost:5000/api/articles/{article_id}
```

**Expected**:

- Status: 200
- Returns single article object

#### 6. Test Create Article

```bash
curl -X POST http://localhost:5000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Article",
    "content": "Test content",
    "originalUrl": "https://test.com"
  }'
```

**Expected**:

- Status: 201
- Returns created article with \_id

#### 7. Test Update Article

```bash
curl -X PUT http://localhost:5000/api/articles/{article_id} \
  -H "Content-Type: application/json" \
  -d '{
    "isUpdated": true,
    "updatedContent": "New content"
  }'
```

**Expected**:

- Status: 200
- Returns updated article

#### 8. Test Delete Article

```bash
curl -X DELETE http://localhost:5000/api/articles/{article_id}
```

**Expected**:

- Status: 200
- Article deleted from database

### Phase 2: Article Updater Script Testing

#### 1. Check Environment Variables

```bash
cd scraper_script
cat .env
```

**Verify**:

- `BACKEND_API_URL` points to correct API
- `OPENAI_API_KEY` is set and valid

#### 2. Run Script

```bash
npm start
```

**Expected Flow**:

1. Fetches articles from API
2. For each article:
   - Searches Google
   - Scrapes 2 reference articles
   - Calls OpenAI API
   - Updates article in database
3. Completes without errors

#### 3. Verify Updated Articles

```bash
curl http://localhost:5000/api/articles
```

**Expected**:

- Articles have `isUpdated: true`
- `updatedContent` field is populated
- `references` array contains 2 objects
- `updatedAt` timestamp is set

### Phase 3: Frontend Testing

#### 1. Start Frontend

```bash
cd frontend
npm start
```

**Expected**: Opens browser at http://localhost:3000

#### 2. Dashboard View

**Test**:

- Stats cards show correct counts
- All articles display in grid
- Each card shows title, preview, date
- Updated badge shows for enhanced articles

**Expected**:

- Responsive grid layout
- All data loads correctly
- No console errors

#### 3. Article Detail View

**Test**:

- Click on an article card
- View opens with full article
- Back button works

**Expected**:

- Smooth transition
- Title and metadata display
- Content renders correctly

#### 4. View Toggle (Updated Articles Only)

**Test**:

- For updated articles, toggle between:
  - Original Version
  - AI-Enhanced Version
  - Side by Side Comparison

**Expected**:

- Content switches correctly
- Markdown renders in enhanced version
- Side-by-side shows both versions

#### 5. References Section

**Test**:

- Scroll to references section
- Click on reference links

**Expected**:

- References display correctly
- Links open in new tab
- All reference info shows

#### 6. Responsive Design

**Test**:

- Resize browser window
- Test on mobile device
- Test on tablet

**Expected**:

- Layout adapts correctly
- All content remains accessible
- No horizontal scrolling

### Integration Testing

#### Full Flow Test

1. **Start Backend**

```bash
cd backend && npm start
```

2. **Scrape Articles**

```bash
curl -X POST http://localhost:5000/api/articles/scrape
```

3. **Verify in Frontend**

- Open http://localhost:3000
- Should see 5 articles
- All should show "Original" badge

4. **Run Updater**

```bash
cd scraper_script && npm start
```

5. **Refresh Frontend**

- Articles now show "Updated" badge
- Can view enhanced versions
- References section appears

**Expected**: Complete flow works without errors

### Error Handling Testing

#### 1. Backend Errors

**Test**: Stop MongoDB

```bash
# Stop MongoDB service
```

**Expected**: Backend shows connection error, graceful handling

**Test**: Invalid article ID

```bash
curl http://localhost:5000/api/articles/invalid_id
```

**Expected**: 500 error with message

**Test**: Missing required fields

```bash
curl -X POST http://localhost:5000/api/articles \
  -H "Content-Type: application/json" \
  -d '{"title": "No URL"}'
```

**Expected**: 400 error, validation message

#### 2. Frontend Errors

**Test**: Stop backend

- Frontend should show error message
- "Retry" button should appear

**Test**: Network delay

- Frontend should show loading spinner
- No UI freezing

#### 3. Updater Script Errors

**Test**: Invalid OpenAI API key
**Expected**: Error logged, script continues for other articles

**Test**: Google search fails
**Expected**: Falls back to mock URLs, script continues

**Test**: Backend API unreachable
**Expected**: Clear error message, script exits gracefully

### Performance Testing

#### Backend

```bash
# Test concurrent requests
for i in {1..10}; do
  curl http://localhost:5000/api/articles &
done
```

**Expected**: All requests complete successfully

#### Frontend

- Test with 50+ articles
- Monitor browser memory
- Check page load time

**Expected**:

- Page loads in < 3 seconds
- Smooth scrolling
- No memory leaks

### Security Testing

#### 1. CORS

```bash
# Try from different origin
curl -H "Origin: http://evil.com" http://localhost:5000/api/articles
```

**Expected**: CORS headers present, proper origin handling

#### 2. SQL Injection (MongoDB)

```bash
curl -X POST http://localhost:5000/api/articles \
  -H "Content-Type: application/json" \
  -d '{"title": {"$gt": ""}, "content": "test", "originalUrl": "test"}'
```

**Expected**: Request fails safely, no database compromise

#### 3. XSS Prevention

- Try inserting `<script>` tags in article content
  **Expected**: Frontend properly escapes HTML

### Browser Compatibility Testing

Test frontend on:

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Chrome
- [ ] Mobile Safari

**Expected**: Works on all browsers

### Accessibility Testing

- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Proper heading hierarchy
- [ ] Alt text for images
- [ ] Color contrast sufficient

## Automated Testing (Optional)

### Backend Tests (Example)

```javascript
// backend/tests/articles.test.js
const request = require("supertest");
const app = require("../server");

describe("GET /api/articles", () => {
  it("should return all articles", async () => {
    const res = await request(app).get("/api/articles");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});
```

### Frontend Tests (Example)

```javascript
// frontend/src/App.test.js
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders dashboard heading", () => {
  render(<App />);
  const heading = screen.getByText(/BeyondChats Articles Dashboard/i);
  expect(heading).toBeInTheDocument();
});
```

## Test Results Documentation

After testing, document:

- ✓ All features working
- ✗ Known issues
- ~ Limitations
- → Improvements needed

Example:

```
✓ All CRUD operations work
✓ Scraping successful
✓ AI enhancement works
✓ Frontend displays correctly
✓ Responsive design works
~ Google search may need captcha
~ OpenAI rate limits apply
→ Add loading states
→ Improve error messages
```

## Pre-Submission Checklist

Before submitting:

- [ ] All tests pass
- [ ] No console errors
- [ ] README is complete
- [ ] .env files not committed
- [ ] Code is clean and commented
- [ ] Git commits are frequent
- [ ] Live link works
- [ ] Screenshots added to README
- [ ] Video demo recorded (optional)

---

**Testing is critical for a good submission. Spend time on this!** 🎯
