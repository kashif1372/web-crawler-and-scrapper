import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { scrapeAndParse } from './services/scraper.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Web Scraper API is running' });
});

// Main scrape endpoint
app.post('/scrape', async (req, res) => {
  try {
    const { url, jsonSchema, crawlMode } = req.body;

    // Validation
    if (!url) {
      return res.status(400).json({ 
        error: 'URL is required',
        message: 'Please provide a valid URL to scrape'
      });
    }

    if (!jsonSchema) {
      return res.status(400).json({ 
        error: 'JSON Schema is required',
        message: 'Please provide a JSON schema for data extraction'
      });
    }

    // Validate URL format
    try {
      new URL(url);
    } catch (error) {
      return res.status(400).json({ 
        error: 'Invalid URL format',
        message: 'Please provide a valid URL (e.g., https://example.com)'
      });
    }

    // Validate JSON Schema
    if (typeof jsonSchema !== 'object') {
      return res.status(400).json({ 
        error: 'Invalid JSON Schema',
        message: 'JSON Schema must be a valid object'
      });
    }

    // Validate crawl mode
    const validCrawlMode = crawlMode === 'single' ? 'single' : 'all';

    console.log(`Processing ${validCrawlMode === 'all' ? 'crawl' : 'scrape'} request for: ${url}`);

    // Scrape and parse
    const result = await scrapeAndParse(url, jsonSchema, validCrawlMode);

    res.json({
      success: true,
      data: result,
      url: url,
      crawlMode: validCrawlMode,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error in /scrape endpoint:', error);
    
    res.status(500).json({
      success: false,
      error: error.message || 'An error occurred during scraping',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not Found',
    message: `Route ${req.url} not found`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/health`);
  
  // Check for API keys
  if (!process.env.FIRECRAWL_API_KEY) {
    console.warn('⚠️  Warning: FIRECRAWL_API_KEY not set in .env file');
  }
  if (!process.env.GEMINI_API_KEY) {
    console.warn('⚠️  Warning: GEMINI_API_KEY not set in .env file');
  }
});

