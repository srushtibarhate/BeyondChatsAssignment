import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import './ArticleDetail.css';

function ArticleDetail({ article, onBack }) {
  const [viewMode, setViewMode] = useState(article.isUpdated ? 'updated' : 'original');

  return (
    <div className="article-detail">
      <button onClick={onBack} className="back-btn">
        ← Back to Articles
      </button>

      <div className="article-header">
        <h1>{article.title}</h1>
        <div className="article-info">
          <span>📅 {new Date(article.createdAt).toLocaleDateString()}</span>
          <span>🔗 <a href={article.originalUrl} target="_blank" rel="noopener noreferrer">
            View Original
          </a></span>
        </div>
      </div>

      {article.isUpdated && (
        <div className="view-toggle">
          <button
            className={viewMode === 'original' ? 'active' : ''}
            onClick={() => setViewMode('original')}
          >
            📄 Original Version
          </button>
          <button
            className={viewMode === 'updated' ? 'active' : ''}
            onClick={() => setViewMode('updated')}
          >
            ✨ AI-Enhanced Version
          </button>
          <button
            className={viewMode === 'comparison' ? 'active' : ''}
            onClick={() => setViewMode('comparison')}
          >
            🔀 Side by Side
          </button>
        </div>
      )}

      <div className="article-content-wrapper">
        {viewMode === 'comparison' ? (
          <div className="comparison-view">
            <div className="content-column">
              <h2>📄 Original</h2>
              <div className="content-box">
                <p>{article.content}</p>
              </div>
            </div>
            <div className="content-column">
              <h2>✨ AI-Enhanced</h2>
              <div className="content-box markdown-content">
                <ReactMarkdown>{article.updatedContent}</ReactMarkdown>
              </div>
            </div>
          </div>
        ) : (
          <div className="single-view">
            <div className="content-box">
              {viewMode === 'original' ? (
                <p>{article.content}</p>
              ) : (
                <div className="markdown-content">
                  <ReactMarkdown>{article.updatedContent}</ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {article.references && article.references.length > 0 && (
        <div className="references-section">
          <h3>📚 References</h3>
          <p className="references-intro">
            This article was enhanced based on insights from the following sources:
          </p>
          <ul className="references-list">
            {article.references.map((ref, index) => (
              <li key={index}>
                <strong>{ref.title}</strong>
                <br />
                <a href={ref.url} target="_blank" rel="noopener noreferrer">
                  {ref.url}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ArticleDetail;
