import React, { useState } from 'react';
import './App.css';

// Default schema examples
const SCHEMAS = {
  services: {
    services: [
      {
        name: "string",
        description: "string"
      }
    ]
  }
};

function App() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [crawlMode, setCrawlMode] = useState('all'); // 'single' or 'all'


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {

      // Make request to backend
      const response = await fetch('/scrape', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: url,
          jsonSchema: SCHEMAS.services,
          crawlMode: crawlMode
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.message || 'Failed to scrape webpage');
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result && result.data) {
      navigator.clipboard.writeText(JSON.stringify(result.data, null, 2));
      alert('JSON copied to clipboard!');
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>Web Scraper</h1>
        </header>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="url">
              <strong>Website URL</strong>
            </label>
            <input
              type="url"
              id="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
              className="input"
            />
          </div>

          <div className="form-group">
            <label>
              <strong>Crawl Mode</strong>
            </label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="crawlMode"
                  value="all"
                  checked={crawlMode === 'all'}
                  onChange={(e) => setCrawlMode(e.target.value)}
                />
                <span>All Pages (Crawl entire site)</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="crawlMode"
                  value="single"
                  checked={crawlMode === 'single'}
                  onChange={(e) => setCrawlMode(e.target.value)}
                />
                <span>Single Page Only</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="submit-button"
          >
            {loading ? 'Processing...' : 'Scrape'}
          </button>
        </form>

        {error && (
          <div className="error-box">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="result-box">
            <div className="result-header">
              <h2>Extraction Result</h2>
              <button onClick={copyToClipboard} className="copy-button">
                Copy JSON
              </button>
            </div>
            <pre className="result-content">
              {JSON.stringify(result.data, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

