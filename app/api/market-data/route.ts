
import { NextResponse } from 'next/server';
import { ASSET_GROUPS } from '@/config/assets';
import { getBatchMarketData } from '@/lib/market-data';

export const dynamic = 'force-dynamic'; // Disable static caching for real-time data

export async function GET(request: Request) {
    try {
        // Flatten all assets to fetch in one go
        const allAssets = ASSET_GROUPS.flatMap(group => group.assets);

        const data = await getBatchMarketData(allAssets);

        // Re-structure by symbol for easy lookup on frontend
        const dataMap = data.reduce((acc, item) => {
            acc[item.symbol] = item;
            return acc;
        }, {} as Record<string, typeof data[0]>);

        return NextResponse.json({
            timestamp: new Date().toISOString(),
            data: dataMap
        });
    } catch (error) {
        console.error("API Error detailed:", error);
        return NextResponse.json(
            { error: 'Failed to fetch market data' },
            { status: 500 }
        );
    }
}
