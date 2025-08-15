"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsService = void 0;
const node_fetch_1 = __importDefault(require("node-fetch"));
class NewsService {
    constructor(apiKey) {
        this.baseUrl = 'https://newsapi.org/v2';
        this.apiKey = apiKey || process.env.NEWS_API_KEY || '';
    }
    async getStockNews(symbol, company) {
        if (!this.apiKey) {
            console.warn('News API key not provided, using mock data');
            return this.getMockNews(symbol);
        }
        try {
            // Search for news about the company/stock
            const searchTerms = company ? `${company} OR ${symbol}` : symbol;
            const url = `${this.baseUrl}/everything?q=${encodeURIComponent(searchTerms)}&sortBy=publishedAt&language=en&pageSize=10&apiKey=${this.apiKey}`;
            const response = await (0, node_fetch_1.default)(url);
            const data = await response.json();
            if (!response.ok) {
                throw new Error(`News API error: ${data.message}`);
            }
            return data.articles?.map((article) => ({
                title: article.title,
                description: article.description,
                url: article.url,
                publishedAt: article.publishedAt,
                source: article.source.name,
                content: article.content,
                urlToImage: article.urlToImage
            })) || [];
        }
        catch (error) {
            console.error(`Error fetching news for ${symbol}:`, error);
            return this.getMockNews(symbol);
        }
    }
    async getMarketNews() {
        if (!this.apiKey) {
            return this.getMockMarketNews();
        }
        try {
            const url = `${this.baseUrl}/everything?q=stock market OR financial markets OR trading&sortBy=publishedAt&language=en&pageSize=20&apiKey=${this.apiKey}`;
            const response = await (0, node_fetch_1.default)(url);
            const data = await response.json();
            if (!response.ok) {
                throw new Error(`News API error: ${data.message}`);
            }
            return data.articles?.map((article) => ({
                title: article.title,
                description: article.description,
                url: article.url,
                publishedAt: article.publishedAt,
                source: article.source.name,
                content: article.content,
                urlToImage: article.urlToImage
            })) || [];
        }
        catch (error) {
            console.error('Error fetching market news:', error);
            return this.getMockMarketNews();
        }
    }
    getMockNews(symbol) {
        const mockNews = {
            'AAPL': [
                {
                    title: "Apple Unveils Revolutionary AI Features in Latest iOS Update",
                    description: "Apple's latest iOS update introduces groundbreaking AI capabilities that enhance user experience across all devices.",
                    url: "https://example.com/apple-ai-update",
                    publishedAt: new Date().toISOString(),
                    source: "TechNews Daily",
                    urlToImage: "https://example.com/apple-image.jpg"
                },
                {
                    title: "Apple Stock Reaches New All-Time High After Earnings Beat",
                    description: "Strong iPhone sales and services revenue drive Apple's stock to record levels.",
                    url: "https://example.com/apple-earnings",
                    publishedAt: new Date(Date.now() - 3600000).toISOString(),
                    source: "Financial Times"
                }
            ],
            'GOOGL': [
                {
                    title: "Google's AI Revolution: New Breakthrough in Machine Learning",
                    description: "Google announces major advances in AI technology that could reshape the industry.",
                    url: "https://example.com/google-ai",
                    publishedAt: new Date().toISOString(),
                    source: "AI Weekly"
                }
            ],
            'MSFT': [
                {
                    title: "Microsoft's Cloud Business Continues Strong Growth",
                    description: "Azure revenue surges as more enterprises adopt cloud solutions.",
                    url: "https://example.com/microsoft-cloud",
                    publishedAt: new Date().toISOString(),
                    source: "Cloud Computing News"
                }
            ],
            'TSLA': [
                {
                    title: "Tesla Announces New Gigafactory in Europe",
                    description: "Expansion plans include increased production capacity and job creation.",
                    url: "https://example.com/tesla-gigafactory",
                    publishedAt: new Date().toISOString(),
                    source: "Electric Vehicle News"
                }
            ]
        };
        return mockNews[symbol] || [];
    }
    getMockMarketNews() {
        return [
            {
                title: "Market Rally Continues as Tech Stocks Lead Gains",
                description: "Technology sector drives broader market higher amid positive earnings reports.",
                url: "https://example.com/market-rally",
                publishedAt: new Date().toISOString(),
                source: "Market Watch"
            },
            {
                title: "Federal Reserve Signals Potential Rate Changes",
                description: "Latest Fed meeting minutes suggest possible monetary policy adjustments.",
                url: "https://example.com/fed-rates",
                publishedAt: new Date(Date.now() - 7200000).toISOString(),
                source: "Financial News"
            }
        ];
    }
}
exports.NewsService = NewsService;
