import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/articles';

function App() {
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setArticles(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch articles. Please make sure the backend server is running.');
      console.error('Error fetching articles:', err);
    } finally {
      setLoading(false);
    }
  };

  const scrapeArticles = async () => {
    try {
      setLoading(true);
      await axios.post(`${API_URL}/scrape`);
      // Refresh articles after scraping
      await fetchArticles();
      alert('Articles scraped successfully!');
    } catch (err) {
      setError('Failed to scrape articles.');
      console.error('Error scraping articles:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
  };

  const handleBack = () => {
    setSelectedArticle(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>📚 BeyondChats Articles Dashboard</h1>
        <p>View original and AI-enhanced articles</p>
        {!selectedArticle && (
          <button onClick={scrapeArticles} className="scrape-btn" disabled={loading}>
            🔄 Scrape More Articles
          </button>
        )}
      </header>

      <main className="App-main">
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading articles...</p>
          </div>
        ) : error ? (
          <div className="error">
            <h2>⚠️ Error</h2>
            <p>{error}</p>
            <button onClick={fetchArticles} className="retry-btn">
              Retry
            </button>
          </div>
        ) : selectedArticle ? (
          <ArticleDetail article={selectedArticle} onBack={handleBack} />
        ) : (
          <ArticleList articles={articles} onArticleClick={handleArticleClick} />
        )}
      </main>

      <footer className="App-footer">
        <p>© 2025 BeyondChats Assignment | Built with React</p>
      </footer>
    </div>
  );
}

export default App;
