"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const stockService_1 = require("./services/stockService");
const newsService_1 = require("./services/newsService");
const sentimentService_1 = require("./services/sentimentService");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3003;
// Initialize services
const stockService = new stockService_1.StockService();
const newsService = new newsService_1.NewsService();
const sentimentService = new sentimentService_1.SentimentService();
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        services: {
            stocks: 'Yahoo Finance API',
            news: process.env.NEWS_API_KEY ? 'News API' : 'Mock Data',
            sentiment: process.env.OPENAI_API_KEY ? 'OpenAI GPT' : 'Basic Analysis'
        }
    });
});
// Get stock data - Enhanced with real API
app.get('/api/stocks/:symbol', async (req, res) => {
    const { symbol } = req.params;
    try {
        const stockData = await stockService.getStockData(symbol.toUpperCase());
        if (!stockData) {
            return res.status(404).json({ error: 'Stock not found' });
        }
        res.json(stockData);
    }
    catch (error) {
        console.error('Error fetching stock data:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Get multiple stocks - Enhanced
app.get('/api/stocks', async (req, res) => {
    const symbols = req.query.symbols;
    try {
        if (!symbols) {
            // Return default stocks if no symbols specified
            const defaultSymbols = ['AAPL', 'GOOGL', 'MSFT', 'TSLA'];
            const results = await stockService.getMultipleStocks(defaultSymbols);
            return res.json(results);
        }
        const symbolList = symbols.split(',').map(s => s.trim().toUpperCase());
        const results = await stockService.getMultipleStocks(symbolList);
        res.json(results);
    }
    catch (error) {
        console.error('Error fetching multiple stocks:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Get news for a stock - Enhanced with real API
app.get('/api/news/:symbol', async (req, res) => {
    const { symbol } = req.params;
    try {
        // Map symbols to company names for better news search
        const companyNames = {
            'AAPL': 'Apple Inc',
            'GOOGL': 'Google Alphabet',
            'MSFT': 'Microsoft Corporation',
            'TSLA': 'Tesla Inc',
            'AMZN': 'Amazon',
            'META': 'Meta Facebook',
            'NVDA': 'NVIDIA Corporation'
        };
        const companyName = companyNames[symbol.toUpperCase()];
        const news = await newsService.getStockNews(symbol.toUpperCase(), companyName);
        res.json(news);
    }
    catch (error) {
        console.error('Error fetching news:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Get sentiment data for a stock - Enhanced with AI
app.get('/api/sentiment/:symbol', async (req, res) => {
    const { symbol } = req.params;
    try {
        // Get recent news for sentiment analysis
        const companyNames = {
            'AAPL': 'Apple Inc',
            'GOOGL': 'Google Alphabet',
            'MSFT': 'Microsoft Corporation',
            'TSLA': 'Tesla Inc',
            'AMZN': 'Amazon',
            'META': 'Meta Facebook',
            'NVDA': 'NVIDIA Corporation'
        };
        const companyName = companyNames[symbol.toUpperCase()];
        const news = await newsService.getStockNews(symbol.toUpperCase(), companyName);
        // Analyze sentiment
        const sentimentAnalysis = await sentimentService.analyzeStockSentiment(symbol.toUpperCase(), news);
        res.json({
            symbol: symbol.toUpperCase(),
            sentiment: sentimentAnalysis.overallSentiment.sentiment,
            score: sentimentAnalysis.overallSentiment.score,
            confidence: sentimentAnalysis.overallSentiment.confidence,
            reasoning: sentimentAnalysis.overallSentiment.reasoning,
            timestamp: sentimentAnalysis.timestamp,
            newsCount: news.length
        });
    }
    catch (error) {
        console.error('Error analyzing sentiment:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Analyze sentiment for text - Enhanced
app.post('/api/sentiment/analyze', async (req, res) => {
    const { text } = req.body;
    if (!text) {
        return res.status(400).json({ error: 'Text is required' });
    }
    try {
        const result = await sentimentService.analyzeText(text);
        res.json(result);
    }
    catch (error) {
        console.error('Error analyzing text sentiment:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Get historical sentiment data - Enhanced
app.get('/api/sentiment/:symbol/history', async (req, res) => {
    const { symbol } = req.params;
    const days = parseInt(req.query.days) || 7;
    try {
        const history = await sentimentService.getHistoricalSentiment(symbol.toUpperCase(), days);
        res.json(history);
    }
    catch (error) {
        console.error('Error fetching sentiment history:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Get historical stock data
app.get('/api/stocks/:symbol/history', async (req, res) => {
    const { symbol } = req.params;
    const days = parseInt(req.query.days) || 30;
    try {
        const history = await stockService.getHistoricalData(symbol.toUpperCase(), days);
        res.json(history);
    }
    catch (error) {
        console.error('Error fetching historical data:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Get market news
app.get('/api/news/market', async (req, res) => {
    try {
        const news = await newsService.getMarketNews();
        res.json(news);
    }
    catch (error) {
        console.error('Error fetching market news:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
// Get detailed sentiment analysis for a stock
app.get('/api/sentiment/:symbol/detailed', async (req, res) => {
    const { symbol } = req.params;
    try {
        const companyNames = {
            'AAPL': 'Apple Inc',
            'GOOGL': 'Google Alphabet',
            'MSFT': 'Microsoft Corporation',
            'TSLA': 'Tesla Inc',
            'AMZN': 'Amazon',
            'META': 'Meta Facebook',
            'NVDA': 'NVIDIA Corporation'
        };
        const companyName = companyNames[symbol.toUpperCase()];
        const news = await newsService.getStockNews(symbol.toUpperCase(), companyName);
        const sentimentAnalysis = await sentimentService.analyzeStockSentiment(symbol.toUpperCase(), news);
        res.json(sentimentAnalysis);
    }
    catch (error) {
        console.error('Error getting detailed sentiment:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`APIs available:`);
    console.log(`- Stock data: http://localhost:${PORT}/api/stocks/AAPL`);
    console.log(`- News: http://localhost:${PORT}/api/news/AAPL`);
    console.log(`- Sentiment: http://localhost:${PORT}/api/sentiment/AAPL`);
    console.log(`- Market news: http://localhost:${PORT}/api/news/market`);
});
