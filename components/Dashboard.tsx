'use client';

import useSWR from 'swr';
import { useState } from 'react';
import { ASSET_GROUPS, AssetGroup } from '@/config/assets';
import { AssetCard } from '@/components/AssetCard';
import { ChevronDown, ChevronUp } from 'lucide-react';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

function GroupSection({ group, marketData }: { group: AssetGroup, marketData: any }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <section className="space-y-6">
            <div className="flex flex-col space-y-2 mb-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <h2 className="text-2xl font-bold text-slate-800 tracking-wide uppercase border-l-4 border-blue-600 pl-4">
                            {group.title}
                        </h2>
                    </div>
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1 font-medium transition-colors"
                    >
                        {isExpanded ? '收起解读' : '深度解读'}
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                </div>

                <p className="text-sm text-slate-500 pl-5">
                    {group.description}
                </p>

                {/* Expandable Details Area */}
                {isExpanded && group.details && (
                    <div className="mt-4 ml-5 p-4 bg-blue-50 rounded-xl text-sm text-slate-700 leading-relaxed border border-blue-100 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="whitespace-pre-line">
                            {group.details.trim()}
                        </div>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {group.assets.map((asset) => (
                    <AssetCard
                        key={asset.symbol}
                        asset={asset}
                        data={marketData[asset.symbol]}
                    />
                ))}
            </div>
        </section>
    );
}

export function Dashboard() {
    const { data, error } = useSWR('/api/market-data', fetcher, {
        refreshInterval: 60000,
    });

    if (error) return <div className="text-red-500 text-center p-10">加载市场数据失败，请检查网络或稍后重试。</div>;

    const marketData = data?.data || {};

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
            <header className="text-center space-y-4 mb-16">
                <h1 className="text-5xl font-extrabold tracking-tight text-slate-900">
                    宏观资产观察
                </h1>
                <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
                    通过核心资产价格变化，透视全球宏观趋势
                </p>
            </header>

            {ASSET_GROUPS.map((group) => (
                <GroupSection key={group.id} group={group} marketData={marketData} />
            ))}

            <footer className="text-center text-slate-400 text-sm mt-24 pb-10 border-t border-slate-200 pt-8">
                数据来源：Yahoo Finance。每分钟自动更新。
            </footer>
        </div>
    );
}
