# 🚀 Quick Setup Guide

Follow these steps to get your Web Scraper up and running in minutes!

## Step 1: Get API Keys

### Firecrawl API Key
1. Visit [https://www.firecrawl.dev/](https://www.firecrawl.dev/)
2. Sign up for a free account
3. Navigate to your dashboard
4. Copy your API key

### Gemini API Key
1. Visit [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

## Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (if not already created)
# Add your API keys to the .env file:
# FIRECRAWL_API_KEY=your_actual_key_here
# GEMINI_API_KEY=your_actual_key_here
# PORT=3001

# Start the backend server
npm start
```

You should see:
```
🚀 Server running on http://localhost:3001
📡 Health check: http://localhost:3001/health
```

## Step 3: Frontend Setup

Open a **new terminal** window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

Your browser will automatically open to `http://localhost:3000`

## Step 4: Test the Application

1. **Enter a URL**: Try `https://news.ycombinator.com` or any public website
2. **Choose a schema**: Click one of the example buttons (Hotels, Products, Articles)
3. **Click "Scrape & Parse"**: Wait for the results
4. **Review the JSON**: Copy or use the extracted data

## 🎯 Testing Checklist

- [ ] Backend server starts without errors
- [ ] Frontend opens in browser
- [ ] Can enter a URL
- [ ] Can modify JSON schema
- [ ] Scraping completes successfully
- [ ] Results display in JSON format
- [ ] Copy button works

## 🐛 Common Issues

### "FIRECRAWL_API_KEY not set"
- Make sure you created the `.env` file in the `backend` directory
- Check that API keys are copied correctly (no extra spaces)

### "Port 3001 already in use"
- Stop any other services using port 3001
- Or change the PORT in `.env` file

### "Cannot connect to backend"
- Ensure backend is running on port 3001
- Check console for error messages
- Try restarting both servers

### "npm: command not found"
- Install Node.js from [nodejs.org](https://nodejs.org/)
- Verify installation: `node --version` and `npm --version`

## 📚 Next Steps

Once everything is working:
1. Try different websites
2. Create custom schemas for your use case
3. Explore the code to understand how it works
4. Customize the UI and add features

## 💡 Pro Tips

- **Start simple**: Use basic schemas first, then add complexity
- **Check the URL**: Make sure the website allows scraping
- **Monitor API usage**: Both Firecrawl and Gemini have rate limits
- **Save your schemas**: Create a library of useful schemas for different sites

Enjoy scraping! 🎉

