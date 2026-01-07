import YahooFinance from 'yahoo-finance2';
import { Asset } from '../config/assets';

const yahooFinance = new YahooFinance();

export interface MarketData {
    symbol: string;
    price: number;
    changePercent: number;
    history: number[]; // Simple array of prices for sparkline
    error?: string;
}

const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY;

// Helper to handle Finnhub dates (Unix timestamp in seconds)
function getFinnhubTimestamps() {
    const end = Math.floor(Date.now() / 1000);
    const start = end - (10 * 24 * 60 * 60); // 10 days ago
    return { start, end };
}

async function fetchFinnhubHistory(symbol: string): Promise<number[]> {
    if (!FINNHUB_API_KEY) return [];
    try {
        const { start, end } = getFinnhubTimestamps();
        // Resolution 'D' for Daily
        const res = await fetch(`https://finnhub.io/api/v1/stock/candle?symbol=${symbol}&resolution=D&from=${start}&to=${end}&token=${FINNHUB_API_KEY}`);
        if (!res.ok) return [];
        const data = await res.json();
        // data.c is array of close prices
        if (data && data.c && Array.isArray(data.c)) {
            return data.c;
        }
        return [];
    } catch (e) {
        console.error(`Finnhub history error for ${symbol}:`, e);
        return [];
    }
}

// Helper to fetch from Finnhub
async function fetchFinnhubQuote(symbol: string): Promise<Partial<MarketData> | null> {
    if (!FINNHUB_API_KEY) return null;
    try {
        // Parallel fetch for quote and history
        const [quoteRes, historyData] = await Promise.all([
            fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`),
            fetchFinnhubHistory(symbol)
        ]);

        if (!quoteRes.ok) return null;
        const data = await quoteRes.json();

        // Finnhub returns { c: current price, dp: percent change, ... }
        if (data.c === 0 && data.dp === 0) return null; // Invalid/empty

        let history = historyData;
        if (history.length > 7) {
            history = history.slice(history.length - 7);
        }

        return {
            price: data.c,
            changePercent: data.dp,
            history: history,
        };
    } catch (e) {
        console.error(`Finnhub fetch error for ${symbol}:`, e);
        return null;
    }
}

export async function getMarketDataForAsset(asset: Asset): Promise<MarketData> {
    const result: MarketData = {
        symbol: asset.symbol,
        price: 0,
        changePercent: 0,
        history: [],
    };

    // 1. Try Yahoo Finance
    try {
        const yahooSymbol = asset.provider_symbol_yahoo || asset.symbol;
        const quote = await yahooFinance.quote(yahooSymbol);

        // For sparkline, we need historical data.
        // We can fetch this in parallel or rely on quote module if it has range? 
        // yahooFinance.quote doesn't return history.
        // We need yahooFinance.chart or historical.
        // Let's use `historical` for 30 days.
        const queryOptions = { period1: '1mo', interval: '1d' } as any;
        // '1mo' is string, but verify type if needed. yahoo-finance2 types might demand Date or string.
        // Actually, historical(symbol, { period1: string }) works.

        // Fetch quote first (critical)
        const quoteData = await yahooFinance.quote(yahooSymbol);

        result.price = quoteData.regularMarketPrice || 0;
        result.changePercent = quoteData.regularMarketChangePercent || 0;

        console.log(`Yahoo Quote Success for ${yahooSymbol}: ${result.price}`);

        // Fetch history using chart API (more robust)
        try {
            // Calculate start date (14 days ago to ensure we have enough for 7 days)
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - 14);

            const chartResult = await yahooFinance.chart(yahooSymbol, {
                period1: startDate.toISOString().split('T')[0], // YYYY-MM-DD
                interval: '1d'
            });

            // chartResult is { meta, quotes, ... }
            if (chartResult && chartResult.quotes) {
                result.history = chartResult.quotes
                    .map((d: any) => d.close)
                    .filter((p: number | null) => p !== null && p !== undefined) as number[];

                // Take last 7
                if (result.history.length > 7) {
                    result.history = result.history.slice(result.history.length - 7);
                }
            }
        } catch (historyError) {
            console.error(`Yahoo Finance chart failed for ${yahooSymbol}:`, historyError);
        }

        return result;

    } catch (e) {
        console.warn(`Yahoo Finance failed for ${asset.symbol} (${asset.provider_symbol_yahoo}), trying backup...`);
    }

    // 2. Try Finnhub (Backup)
    if (asset.provider_symbol_finnhub) {
        const finnhubData = await fetchFinnhubQuote(asset.provider_symbol_finnhub);
        if (finnhubData && finnhubData.price) {
            return { ...result, ...finnhubData } as MarketData;
        }
    }

    // 3. Fallback / Error
    return { ...result, error: "Data unavailable" };
}

export async function getBatchMarketData(assets: Asset[]): Promise<MarketData[]> {
    // Process in parallel
    const promises = assets.map(asset => getMarketDataForAsset(asset));
    return Promise.all(promises);
}
