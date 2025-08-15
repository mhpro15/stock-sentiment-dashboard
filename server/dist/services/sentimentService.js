"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SentimentService = void 0;
const openai_1 = __importDefault(require("openai"));
class SentimentService {
    constructor() {
        const apiKey = process.env.OPENAI_API_KEY;
        this.useOpenAI = !!apiKey;
        if (apiKey) {
            this.openai = new openai_1.default({
                apiKey: apiKey
            });
        }
        else {
            console.warn('OpenAI API key not provided, using basic sentiment analysis');
        }
    }
    async analyzeText(text) {
        if (this.useOpenAI && this.openai) {
            return this.analyzeWithOpenAI(text);
        }
        return this.analyzeBasic(text);
    }
    async analyzeStockSentiment(symbol, articles) {
        const newsAnalysis = await Promise.all(articles.map(async (article) => ({
            article,
            sentiment: await this.analyzeText(`${article.title} ${article.description}`)
        })));
        // Calculate overall sentiment
        const sentimentScores = newsAnalysis.map(na => na.sentiment.score);
        const avgScore = sentimentScores.length > 0
            ? sentimentScores.reduce((sum, score) => sum + score, 0) / sentimentScores.length
            : 0;
        const avgConfidence = newsAnalysis.length > 0
            ? newsAnalysis.reduce((sum, na) => sum + na.sentiment.confidence, 0) / newsAnalysis.length
            : 0;
        let overallSentiment = 'neutral';
        if (avgScore > 0.2)
            overallSentiment = 'positive';
        else if (avgScore < -0.2)
            overallSentiment = 'negative';
        return {
            symbol,
            overallSentiment: {
                sentiment: overallSentiment,
                score: avgScore,
                confidence: avgConfidence,
                reasoning: `Analysis based on ${articles.length} recent news articles`
            },
            newsAnalysis,
            timestamp: Date.now()
        };
    }
    async analyzeWithOpenAI(text) {
        try {
            const response = await this.openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content: `You are a financial sentiment analysis expert. Analyze the sentiment of financial news and return a JSON response with:
            - sentiment: "positive", "negative", or "neutral"
            - score: number between -1 (very negative) and 1 (very positive)
            - confidence: number between 0 and 1 indicating how confident you are
            - reasoning: brief explanation of your analysis
            
            Focus on financial implications and market impact.`
                    },
                    {
                        role: "user",
                        content: `Analyze the sentiment of this financial text: "${text}"`
                    }
                ],
                temperature: 0.1,
                max_tokens: 200
            });
            const content = response.choices[0]?.message?.content;
            if (!content) {
                throw new Error('No response from OpenAI');
            }
            try {
                const result = JSON.parse(content);
                return {
                    sentiment: result.sentiment,
                    score: Math.max(-1, Math.min(1, result.score)),
                    confidence: Math.max(0, Math.min(1, result.confidence)),
                    reasoning: result.reasoning
                };
            }
            catch (parseError) {
                console.error('Error parsing OpenAI response:', parseError);
                return this.analyzeBasic(text);
            }
        }
        catch (error) {
            console.error('OpenAI API error:', error);
            return this.analyzeBasic(text);
        }
    }
    analyzeBasic(text) {
        const positiveWords = [
            'good', 'great', 'excellent', 'positive', 'growth', 'surge', 'strong',
            'innovative', 'impressive', 'breakthrough', 'success', 'profit', 'gain',
            'bullish', 'optimistic', 'soar', 'rally', 'beat', 'exceed', 'outperform',
            'record', 'high', 'boost', 'advance', 'rise', 'jump', 'climb'
        ];
        const negativeWords = [
            'bad', 'terrible', 'negative', 'decline', 'drop', 'challenges', 'slowdown',
            'issues', 'problem', 'loss', 'fall', 'bearish', 'pessimistic', 'crash',
            'plunge', 'tumble', 'miss', 'underperform', 'concern', 'risk', 'threat',
            'warning', 'cut', 'reduce', 'slash', 'weak', 'low'
        ];
        const words = text.toLowerCase().split(/\W+/);
        let score = 0;
        let wordCount = 0;
        words.forEach(word => {
            if (positiveWords.includes(word)) {
                score += 1;
                wordCount++;
            }
            else if (negativeWords.includes(word)) {
                score -= 1;
                wordCount++;
            }
        });
        // Normalize score
        const normalizedScore = wordCount > 0 ? Math.max(-1, Math.min(1, score / Math.max(wordCount, 3))) : 0;
        let sentiment = 'neutral';
        if (normalizedScore > 0.2)
            sentiment = 'positive';
        else if (normalizedScore < -0.2)
            sentiment = 'negative';
        return {
            sentiment,
            score: normalizedScore,
            confidence: Math.min(wordCount / 5, 1), // Higher confidence with more sentiment words
            reasoning: `Basic analysis found ${wordCount} sentiment indicators`
        };
    }
    async getHistoricalSentiment(symbol, days = 7) {
        // Generate mock historical sentiment data
        // In production, this would query a database of historical sentiment analysis
        const history = [];
        const now = Date.now();
        for (let i = days; i >= 0; i--) {
            const timestamp = now - (i * 24 * 60 * 60 * 1000);
            const date = new Date(timestamp);
            // Generate realistic sentiment variation
            const baseScore = (Math.random() - 0.5) * 1.5;
            const score = Math.max(-1, Math.min(1, baseScore));
            let sentiment = 'neutral';
            if (score > 0.2)
                sentiment = 'positive';
            else if (score < -0.2)
                sentiment = 'negative';
            history.push({
                date: date.toISOString().split('T')[0],
                sentiment: {
                    sentiment,
                    score,
                    confidence: 0.7 + Math.random() * 0.3,
                    reasoning: 'Historical analysis'
                },
                timestamp
            });
        }
        return history;
    }
}
exports.SentimentService = SentimentService;
