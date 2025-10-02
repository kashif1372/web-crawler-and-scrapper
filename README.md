# 🔥 Full-Stack Web Scraper with Firecrawl + Gemini LLM

A powerful web scraping application that extracts and structures data from any webpage using Firecrawl's intelligent scraping and Google's Gemini LLM for AI-powered data extraction into custom JSON schemas.

## ✨ Features

- 🌐 **Smart Web Scraping**: Uses Firecrawl API to extract clean, structured content from any webpage
- 🤖 **AI-Powered Parsing**: Leverages Google's Gemini LLM to convert scraped content into custom JSON formats
- 📋 **Custom Schema Support**: Define your own JSON structure for data extraction
- 🎨 **Modern UI**: Beautiful, responsive React frontend with gradient design
- ⚡ **Fast & Efficient**: Optimized token usage by extracting only main content
- 🛡️ **Error Handling**: Comprehensive validation and error messages
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices

## 🏗️ Architecture

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   React     │ ───> │   Express   │ ───> │  Firecrawl  │      │   Gemini    │
│  Frontend   │      │   Backend   │      │     API     │ ───> │     LLM     │
│             │ <─── │             │ <─── │             │      │             │
└─────────────┘      └─────────────┘      └─────────────┘      └─────────────┘
```

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Firecrawl API Key** - Get from [firecrawl.dev](https://www.firecrawl.dev/)
- **Gemini API Key** - Get from [Google AI Studio](https://makersuite.google.com/app/apikey)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
cd "/home/kashif/Documents/PROJECTS/web scrapper"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
# Firecrawl API Key
FIRECRAWL_API_KEY=your_firecrawl_api_key_here

# Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here

# Server Port
PORT=3001
```

Start the backend server:

```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:3001`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The frontend will automatically open at `http://localhost:3000`

## 📖 Usage

### Basic Workflow

1. **Enter URL**: Paste the webpage URL you want to scrape
2. **Define Schema**: Choose a template or write your custom JSON schema
3. **Scrape & Parse**: Click the button to start the process
4. **Review Results**: View the extracted JSON data
5. **Copy JSON**: Use the copy button to export the results

### Example Schemas

#### Hotels Schema
```json
{
  "hotels": [
    {
      "name": "string",
      "location": "string",
      "rating": "number",
      "price": "string"
    }
  ]
}
```

#### Products Schema
```json
{
  "products": [
    {
      "title": "string",
      "price": "number",
      "description": "string",
      "availability": "string"
    }
  ]
}
```

#### Articles Schema
```json
{
  "articles": [
    {
      "title": "string",
      "author": "string",
      "date": "string",
      "content": "string"
    }
  ]
}
```

### Custom Schema Tips

- Use descriptive field names
- Specify data types: `"string"`, `"number"`, `"boolean"`
- Use arrays `[]` for lists of items
- Keep schemas focused on the data you need

## 🔧 API Reference

### POST /scrape

Scrapes a webpage and extracts structured data.

**Request Body:**
```json
{
  "url": "https://example.com",
  "jsonSchema": {
    "items": [
      {
        "name": "string",
        "price": "number"
      }
    ]
  }
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "name": "Example Item",
        "price": 99.99
      }
    ]
  },
  "url": "https://example.com",
  "timestamp": "2025-10-02T12:00:00.000Z"
}
```

**Error Response (400/500):**
```json
{
  "success": false,
  "error": "Error message",
  "message": "Detailed description"
}
```

### GET /health

Health check endpoint.

**Response (200):**
```json
{
  "status": "ok",
  "message": "Web Scraper API is running"
}
```

## 🎯 Use Cases

- **E-commerce**: Extract product listings, prices, and reviews
- **Real Estate**: Scrape property listings and details
- **News**: Collect article headlines and content
- **Research**: Gather structured data from multiple sources
- **Monitoring**: Track changes in webpage content
- **Data Analysis**: Build datasets from web sources

## 🛠️ Technology Stack

### Backend
- **Node.js**: Runtime environment
- **Express**: Web framework
- **Firecrawl API**: Web scraping service
- **Google Gemini AI**: LLM for data extraction
- **Axios**: HTTP client
- **dotenv**: Environment configuration

### Frontend
- **React**: UI library
- **CSS3**: Styling with gradients and animations
- **Fetch API**: HTTP requests

## 📁 Project Structure

```
web scrapper/
├── backend/
│   ├── services/
│   │   └── scraper.js       # Firecrawl & Gemini integration
│   ├── server.js             # Express server & routes
│   ├── package.json
│   └── .env                  # API keys (create this)
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js           # Main React component
│   │   ├── App.css          # Styles
│   │   ├── index.js         # React entry point
│   │   └── index.css        # Global styles
│   └── package.json
└── README.md
```

## 🔒 Security Notes

- Never commit `.env` files to version control
- Keep API keys secure and rotate them regularly
- Use environment variables for all sensitive data
- Validate all user inputs on the backend
- Rate limit API calls to prevent abuse

## 🐛 Troubleshooting

### Backend won't start
- Check if `.env` file exists with valid API keys
- Ensure port 3001 is not in use
- Verify Node.js version (v16+)

### Frontend can't connect to backend
- Make sure backend is running on port 3001
- Check proxy setting in `frontend/package.json`
- Clear browser cache and restart both servers

### Scraping fails
- Verify Firecrawl API key is valid
- Check if the target URL is accessible
- Some websites may block scraping

### Invalid JSON returned
- Try a simpler schema first
- Ensure the webpage has the data you're looking for
- Check Gemini API quota and limits

## 🚀 Deployment

### Backend Deployment (e.g., Heroku, Railway)

1. Set environment variables in your hosting platform
2. Update CORS settings if frontend is on different domain
3. Deploy backend code

### Frontend Deployment (e.g., Vercel, Netlify)

1. Update API endpoint in frontend code (remove proxy)
2. Build the production version: `npm run build`
3. Deploy the `build` folder

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 💡 Future Enhancements

- [ ] Batch URL processing
- [ ] Export to CSV/Excel
- [ ] Schema templates library
- [ ] User authentication
- [ ] Scraping history
- [ ] Scheduled scraping jobs
- [ ] Advanced filtering options
- [ ] API rate limiting
- [ ] Docker containerization

## 📧 Support

For questions or issues, please open a GitHub issue or contact the maintainers.

---

**Built with ❤️ using React, Node.js, Firecrawl, and Gemini LLM**

