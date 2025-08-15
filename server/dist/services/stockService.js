"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockService = void 0;
const yahoo_finance2_1 = __importDefault(require("yahoo-finance2"));
class StockService {
    async getStockData(symbol) {
        try {
            const quote = await yahoo_finance2_1.default.quote(symbol);
            if (!quote || !quote.regularMarketPrice) {
                return null;
            }
            return {
                symbol: quote.symbol || symbol,
                price: quote.regularMarketPrice || 0,
                change: quote.regularMarketChange || 0,
                changePercent: quote.regularMarketChangePercent || 0,
                timestamp: Date.now(),
                volume: quote.regularMarketVolume,
                marketCap: quote.marketCap,
                peRatio: quote.trailingPE,
                high52Week: quote.fiftyTwoWeekHigh,
                low52Week: quote.fiftyTwoWeekLow
            };
        }
        catch (error) {
            console.error(`Error fetching stock data for ${symbol}:`, error);
            return null;
        }
    }
    async getMultipleStocks(symbols) {
        const promises = symbols.map(symbol => this.getStockData(symbol));
        const results = await Promise.allSettled(promises);
        return results
            .filter((result) => result.status === 'fulfilled' && result.value !== null)
            .map(result => result.value);
    }
    async getHistoricalData(symbol, days = 30) {
        try {
            const endDate = new Date();
            const startDate = new Date();
            startDate.setDate(endDate.getDate() - days);
            const historical = await yahoo_finance2_1.default.historical(symbol, {
                period1: startDate,
                period2: endDate,
                interval: '1d'
            });
            return historical.map(day => ({
                date: day.date,
                price: day.close,
                volume: day.volume,
                high: day.high,
                low: day.low,
                open: day.open
            }));
        }
        catch (error) {
            console.error(`Error fetching historical data for ${symbol}:`, error);
            return [];
        }
    }
}
exports.StockService = StockService;
