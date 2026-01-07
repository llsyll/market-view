'use client';

import { AreaChart, Area, ResponsiveContainer, YAxis, Tooltip } from 'recharts';

interface SparklineProps {
    data: number[];
    color?: string;
    isPositive?: boolean;
}

export function Sparkline({ data, isPositive = true }: SparklineProps) {
    // Format for Recharts: [{ val: 10 }, { val: 12 }...]
    const chartData = data.map((val, i) => ({ i, val }));

    // Modern Green/Red colors
    const color = isPositive ? '#10b981' : '#f43f5e'; // emerald-500 / rose-500
    const id = `gradient-${Math.random().toString(36).substr(2, 9)}`; // Unique ID for gradient

    return (
        <div className="h-full w-full min-h-[40px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    {/* Hide Axis but keep domain automatic to fit the curve */}
                    <YAxis domain={['dataMin', 'dataMax']} hide />
                    <Area
                        type="monotone"
                        dataKey="val"
                        stroke={color}
                        strokeWidth={2}
                        fillOpacity={1}
                        fill={`url(#${id})`}
                        isAnimationActive={true}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
