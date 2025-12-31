import React from 'react';
import './ArticleList.css';

function ArticleList({ articles, onArticleClick }) {
  if (articles.length === 0) {
    return (
      <div className="empty-state">
        <h2>📭 No Articles Found</h2>
        <p>Please run the scraper to fetch articles first.</p>
      </div>
    );
  }

  return (
    <div className="article-list">
      <div className="stats">
        <div className="stat-card">
          <h3>{articles.length}</h3>
          <p>Total Articles</p>
        </div>
        <div className="stat-card">
          <h3>{articles.filter(a => a.isUpdated).length}</h3>
          <p>Updated Articles</p>
        </div>
        <div className="stat-card">
          <h3>{articles.filter(a => !a.isUpdated).length}</h3>
          <p>Original Only</p>
        </div>
      </div>

      <div className="articles-grid">
        {articles.map((article) => (
          <div
            key={article._id}
            className="article-card"
            onClick={() => onArticleClick(article)}
          >
            <div className="article-card-header">
              {article.isUpdated && (
                <span className="badge updated">✨ Updated</span>
              )}
              {!article.isUpdated && (
                <span className="badge original">📄 Original</span>
              )}
            </div>
            <h3 className="article-title">{article.title}</h3>
            <p className="article-preview">
              {article.content.substring(0, 150)}...
            </p>
            <div className="article-meta">
              <span className="article-date">
                📅 {new Date(article.createdAt).toLocaleDateString()}
              </span>
              {article.references && article.references.length > 0 && (
                <span className="article-refs">
                  🔗 {article.references.length} references
                </span>
              )}
            </div>
            <button className="read-more-btn">
              Read More →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ArticleList;
