import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkline } from "@/components/Sparkline";
import { MarketData } from "@/lib/market-data";
import { Asset } from "@/config/assets";

interface AssetCardProps {
    asset: Asset;
    data?: MarketData;
}

export function AssetCard({ asset, data }: AssetCardProps) {
    if (!data) {
        return (
            <Card className="w-full bg-white border-none shadow-sm rounded-[20px] animate-pulse">
                <CardContent className="h-32 flex items-center justify-center text-slate-400 text-sm">
                    加载中...
                </CardContent>
            </Card>
        );
    }

    // Handle explicit error or empty data
    if (data.error || (data.price === 0 && data.changePercent === 0)) {
        return (
            <Card className="bg-white border-none shadow-sm rounded-[20px] min-w-[200px] opacity-70">
                <CardContent className="p-5 flex flex-col gap-3">
                    <h3 className="text-sm font-semibold text-slate-700">{asset.name}</h3>
                    <div className="text-sm text-red-400 flex items-center h-12">
                        {data.error || "暂无数据"}
                    </div>
                    <span className="text-xs text-slate-400 font-medium">{asset.symbol}</span>
                </CardContent>
            </Card>
        );
    }

    const isPositive = data.changePercent >= 0;
    const priceFormatted = data.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const percentFormatted = `${isPositive ? '+' : ''}${data.changePercent.toFixed(2)}%`;

    return (
        <Card className="bg-white border-none shadow-sm hover:shadow-md transition-shadow duration-300 rounded-[20px] min-w-[200px] overflow-hidden">
            <CardContent className="p-5 flex flex-col justify-between h-full relative">
                {/* Top Row: Icon/Name and Badge */}
                <div className="flex justify-between items-start mb-2">
                    <div className="flex flex-col">
                        <h3 className="text-[15px] font-bold text-slate-700 leading-tight mb-1">{asset.name}</h3>
                        <span className="text-[11px] text-slate-400 font-semibold">{asset.symbol}</span>
                    </div>
                    {/* Badge is now cleaner text */}
                    <div className={`text-xs font-bold px-2 py-1 rounded-full ${isPositive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
                        {percentFormatted}
                    </div>
                </div>

                {/* Middle Row: Price */}
                <div className="mb-4">
                    <div className="text-2xl font-extrabold text-slate-800 tracking-tight">${priceFormatted}</div>
                </div>

                {/* Bottom Row: Sparkline */}
                <div className="w-full mt-auto">
                    <div className="text-[10px] text-slate-400 font-medium mb-1 pl-1">7日走势</div>
                    <div className="h-12 w-full">
                        {data.history && data.history.length > 0 ? (
                            <Sparkline data={data.history} isPositive={isPositive} />
                        ) : (
                            <div className="h-full w-full bg-slate-50 rounded-lg" />
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
