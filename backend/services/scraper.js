import axios from 'axios';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

// Initialize Gemini AI
let genAI;
try {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  console.log('✅ Gemini AI initialized successfully');
} catch (error) {
  console.error('❌ Failed to initialize Gemini AI:', error.message);
  throw new Error('Failed to initialize Gemini AI. Please check your API key.');
}

/**
 * Scrape webpage content using Firecrawl API (single page)
 * @param {string} url - The URL to scrape
 * @returns {Promise<string>} - Cleaned markdown content
 */
async function scrapeWithFirecrawl(url) {
  try {
    const response = await axios.post(
      'https://api.firecrawl.dev/v0/scrape',
      {
        url: url,
        pageOptions: {
          onlyMainContent: true // Optimize token usage by getting only main content
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.FIRECRAWL_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (!response.data || !response.data.data) {
      throw new Error('Invalid response from Firecrawl API');
    }

    const content = response.data.data.markdown || response.data.data.content || '';

    if (!content) {
      throw new Error('No content extracted from the webpage');
    }

    console.log(`✓ Successfully scraped ${url} (${content.length} characters)`);
    return content;

  } catch (error) {
    if (error.response) {
      // Firecrawl API error
      throw new Error(`Firecrawl API error: ${error.response.data?.error || error.response.statusText}`);
    } else if (error.request) {
      // Network error
      throw new Error('Unable to reach Firecrawl API. Please check your internet connection.');
    } else {
      throw error;
    }
  }
}

/**
 * Crawl all pages using Firecrawl API
 * @param {string} url - The URL to start crawling from
 * @returns {Promise<string>} - Combined markdown content from all pages
 */
async function crawlWithFirecrawl(url) {
  try {
    console.log(`🕷️ Starting crawl for ${url}...`);
    
    // Start the crawl job
    const crawlResponse = await axios.post(
      'https://api.firecrawl.dev/v0/crawl',
      {
        url: url,
        crawlerOptions: {
          limit: 10, // Limit to 10 pages to avoid excessive token usage
        },
        pageOptions: {
          onlyMainContent: true // Optimize token usage by getting only main content
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.FIRECRAWL_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (!crawlResponse.data || !crawlResponse.data.jobId) {
      throw new Error('Invalid response from Firecrawl crawl API');
    }

    const jobId = crawlResponse.data.jobId;
    console.log(`📋 Crawl job started with ID: ${jobId}`);

    // Poll for job completion
    let attempts = 0;
    const maxAttempts = 60; // Wait up to 5 minutes (60 * 5 seconds)
    
    while (attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5 seconds
      
      const statusResponse = await axios.get(
        `https://api.firecrawl.dev/v0/crawl/status/${jobId}`,
        {
          headers: {
            'Authorization': `Bearer ${process.env.FIRECRAWL_API_KEY}`,
          }
        }
      );

      const status = statusResponse.data.status;
      console.log(`🔄 Crawl status: ${status}`);

      if (status === 'completed') {
        const pages = statusResponse.data.data || [];
        
        if (pages.length === 0) {
          throw new Error('No pages were crawled');
        }

        console.log(`✓ Successfully crawled ${pages.length} pages`);
        
        // Combine content from all pages
        const combinedContent = pages.map((page, index) => {
          const pageContent = page.markdown || page.content || '';
          return `\n\n=== Page ${index + 1}: ${page.url || 'Unknown URL'} ===\n\n${pageContent}`;
        }).join('\n\n');

        console.log(`✓ Combined content from all pages (${combinedContent.length} characters)`);
        return combinedContent;
      }

      if (status === 'failed') {
        throw new Error('Crawl job failed');
      }

      attempts++;
    }

    throw new Error('Crawl job timed out after 5 minutes');

  } catch (error) {
    if (error.response) {
      // Firecrawl API error
      throw new Error(`Firecrawl crawl API error: ${error.response.data?.error || error.response.statusText}`);
    } else if (error.request) {
      // Network error
      throw new Error('Unable to reach Firecrawl API. Please check your internet connection.');
    } else {
      throw error;
    }
  }
}

/**
 * Parse content using Gemini LLM
 * @param {string} content - The scraped content
 * @param {object} jsonSchema - The desired JSON schema
 * @returns {Promise<object>} - Parsed JSON data
 */
async function parseWithGemini(content, jsonSchema) {
  try {
    // First, let's try to list available models to see what's actually available
    console.log('🔍 Checking available models...');

    // Try the most common model names that should work
    const modelsToTry = [
      'gemini-2.5-flash',
      'gemini-1.5-flash',
      'gemini-1.5-pro',
      'gemini-pro',
      'models/gemini-1.5-flash',
      'models/gemini-1.5-pro',
      'models/gemini-pro'
    ];

    for (const modelName of modelsToTry) {
      try {
        console.log(`🔄 Trying model: ${modelName}`);
        const model = genAI.getGenerativeModel({ model: modelName });

        const prompt = `You are a helpful assistant. Extract data from the following webpage content into the JSON format defined below.

Webpage content:
"""
${content}
"""

The JSON output must strictly follow this schema:
${JSON.stringify(jsonSchema, null, 2)}

Return only valid JSON with no extra text, no markdown formatting, no code blocks. Just the raw JSON object.`;

        console.log('📤 Sending request to Gemini LLM...');

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log('📥 Received response from Gemini LLM');

        // Clean the response - remove markdown code blocks if present
        let cleanedText = text.trim();

        // Remove ```json or ``` markers
        cleanedText = cleanedText.replace(/^```json\s*/i, '');
        cleanedText = cleanedText.replace(/^```\s*/i, '');
        cleanedText = cleanedText.replace(/\s*```$/i, '');
        cleanedText = cleanedText.trim();

        // Parse JSON
        try {
          const parsedData = JSON.parse(cleanedText);
          console.log(`✓ Successfully parsed JSON from Gemini response using ${modelName}`);
          return parsedData;
        } catch (parseError) {
          console.error('Failed to parse Gemini response as JSON:', cleanedText);
          throw new Error('Gemini did not return valid JSON. Try a different schema or webpage.');
        }

      } catch (error) {
        console.log(`❌ Model ${modelName} failed:`, error.message);

        // If this is the last model to try, throw the error
        if (modelName === modelsToTry[modelsToTry.length - 1]) {
          if (error.message.includes('API key') || error.message.includes('401')) {
            throw new Error('Invalid or missing Gemini API key. Please check your .env file.');
          }
          if (error.message.includes('404') || error.message.includes('not found')) {
            throw new Error('No supported Gemini models available. Please check your API access and region.');
          }
          throw error;
        }

        // Continue to next model
        continue;
      }
    }
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
}

/**
 * Main function: Scrape webpage and parse with LLM
 * @param {string} url - The URL to scrape
 * @param {object} jsonSchema - The desired JSON schema
 * @param {string} crawlMode - 'single' for single page or 'all' for all pages (default: 'all')
 * @returns {Promise<object>} - Parsed JSON data
 */
export async function scrapeAndParse(url, jsonSchema, crawlMode = 'all') {
  // Step 1: Scrape or Crawl with Firecrawl based on mode
  let scrapedContent;
  
  if (crawlMode === 'single') {
    console.log('🔍 Mode: Single page scraping');
    scrapedContent = await scrapeWithFirecrawl(url);
  } else {
    console.log('🕷️ Mode: Crawling all pages');
    scrapedContent = await crawlWithFirecrawl(url);
  }

  // Step 2: Parse with Gemini
  const parsedData = await parseWithGemini(scrapedContent, jsonSchema);

  return parsedData;
}

