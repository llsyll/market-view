import yahooFinance from 'yahoo-finance2';

async function test() {
    console.log('Type of default:', typeof yahooFinance);

    try {
        console.log('Instantiating new yahooFinance()...');
        const yf = new yahooFinance(); // @ts-ignore
        console.log('Instance keys:', Object.keys(yf));

        const quote = await yf.quote('GLD');
        console.log('Quote success:', quote.regularMarketPrice);

        const chart = await yf.chart('GLD', { period1: '2024-01-01' });
        console.log('Chart success:', chart.quotes.length);
    } catch (e: any) {
        console.error('Failed:', e.message);
    }
}

test();
