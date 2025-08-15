# AI-Powered News & Stock Sentiment Dashboard

A comprehensive real-time stock tracking and sentiment analysis dashboard that combines live market data with AI-powered sentiment analysis from news sources.

## 🚀 Features

### Core Functionality
- **Real-time Stock Tracking**: Live stock prices using Yahoo Finance API
- **AI Sentiment Analysis**: OpenAI GPT-powered sentiment analysis with intelligent fallback
- **News Integration**: Real-time news articles from News API
- **Interactive Charts**: Price vs sentiment correlation visualization
- **Portfolio Management**: Add/remove stocks, performance tracking
- **Market Overview**: General market news and trends

### Advanced Features
- **Performance Analytics**: Best/worst performers, portfolio metrics
- **Enhanced Stock Data**: Volume, market cap, P/E ratios, 52-week highs/lows
- **Sentiment Confidence**: AI confidence scores and reasoning
- **Historical Data**: Price and sentiment trend analysis
- **Responsive Design**: Mobile-friendly interface with dark mode

## 🛠 Tech Stack

### Frontend
- **Next.js 15.4.6** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type-safe server development
- **Yahoo Finance API** - Live stock data
- **News API** - Real-time news articles
- **OpenAI API** - Advanced sentiment analysis

## 📁 Project Structure

```
stocks/
├── client/                 # Next.js frontend
│   ├── src/app/
│   │   ├── components/     # React components
│   │   │   ├── StockDashboard.tsx
│   │   │   ├── StockCard.tsx
│   │   │   ├── StockChart.tsx
│   │   │   ├── NewsPanel.tsx
│   │   │   ├── MarketOverview.tsx
│   │   │   └── StockPerformance.tsx
│   │   ├── types.ts        # TypeScript interfaces
│   │   └── page.tsx        # Main page
│   └── package.json
├── server/                 # Express.js backend
│   ├── src/
│   │   ├── services/       # API services
│   │   │   ├── stockService.ts
│   │   │   ├── newsService.ts
│   │   │   └── sentimentService.ts
│   │   └── index.ts        # Express server
│   ├── .env               # Environment variables
│   └── package.json
├── instruction.md         # Project requirements
├── rules.md              # Development rules
└── memory.md             # Development history
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Optional: API keys for enhanced features

### Installation

1. **Clone and setup the project**
   ```bash
   cd stocks
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd server
   npm install
   
   # Frontend
   cd ../client
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy and edit server/.env
   cd ../server
   cp .env.example .env
   ```
   
   Add your API keys (optional - app works with fallback data):
   ```env
   OPENAI_API_KEY=sk-your_openai_api_key_here
   NEWS_API_KEY=your_news_api_key_here
   ```

4. **Build and start the backend**
   ```bash
   npm run build
   npm start
   ```

5. **Start the frontend** (in a new terminal)
   ```bash
   cd ../client
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:3000 (or next available port)
   - Backend API: http://localhost:3003

## 🔧 API Endpoints

### Stock Data
- `GET /api/stocks/:symbol` - Get individual stock data
- `GET /api/stocks?symbols=AAPL,GOOGL` - Get multiple stocks
- `GET /api/stocks/:symbol/history?days=30` - Historical data

### News & Sentiment
- `GET /api/news/:symbol` - Stock-specific news
- `GET /api/news/market` - General market news
- `GET /api/sentiment/:symbol` - Sentiment analysis
- `GET /api/sentiment/:symbol/detailed` - Detailed sentiment
- `GET /api/sentiment/:symbol/history` - Historical sentiment
- `POST /api/sentiment/analyze` - Analyze custom text

### System
- `GET /health` - Health check and service status

## 🎯 Usage Guide

### Adding Stocks
1. Use the "Add Stock Symbol" form at the top
2. Enter any valid stock symbol (e.g., AAPL, GOOGL, MSFT)
3. Click "Add Stock" to start tracking

### Viewing Details
1. Click on any stock card to view detailed information
2. See price/sentiment charts and latest news
3. Monitor real-time updates

### Portfolio Analytics
- View overall portfolio performance in the top right
- See best and worst performing stocks
- Track total value and percentage changes

## 🔑 API Keys Setup

### OpenAI API (for advanced sentiment analysis)
1. Visit https://platform.openai.com/api-keys
2. Create an account and generate an API key
3. Add to `.env`: `OPENAI_API_KEY=sk-your_key_here`
4. **Recommended Models**: 
   - `gpt-4o-mini` (cost-effective, currently used)
   - `gpt-4o` (highest quality)
   - Model auto-selection with fallback logic

### News API (for real news articles)
1. Visit https://newsapi.org/register
2. Register for a free account
3. Add to `.env`: `NEWS_API_KEY=your_key_here`

**Note**: Without API keys, the app uses intelligent fallback systems and still provides full functionality with mock data.

### OpenAI API Features Used
- **Chat Completions API**: Latest v1/chat/completions endpoint
- **JSON Mode**: Structured responses with `response_format: json_object`
- **Smart Retries**: Automatic retry logic with exponential backoff
- **Error Handling**: Graceful fallback to basic sentiment analysis
- **Cost Optimization**: Using gpt-4o-mini for optimal cost/performance ratio

## 🌐 Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Deploy automatically on push to main branch

### Backend (Azure)
1. Create an Azure App Service
2. Configure environment variables in Azure portal
3. Deploy using GitHub Actions or Azure CLI

## 🧪 Testing

```bash
# Backend tests
cd server
npm test

# Frontend tests  
cd client
npm test
```

## 📊 Performance

- **Real-time Updates**: Stock data refreshes every 30 seconds
- **News Updates**: Market news refreshes every 5 minutes
- **Optimized Rendering**: Efficient React component updates
- **API Caching**: Intelligent caching to reduce API calls

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the `/health` endpoint for service status
- Review console logs for debugging information
- Ensure all dependencies are properly installed

## 🔮 Future Enhancements

- Real-time WebSocket updates
- User authentication and portfolios
- Advanced technical indicators
- Mobile app development
- Machine learning price predictions
- Social media sentiment integration
