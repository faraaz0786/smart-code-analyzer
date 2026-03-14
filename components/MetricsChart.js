'use client';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from 'recharts';

export default function MetricsChart({ metrics }) {
    if (!metrics) return null;

    // Prepare data for the chart
    const data = [
        { name: 'Cyclomatic', value: metrics.cyclomaticComplexity, color: '#a855f7' }, // purple-500
        { name: 'Nesting', value: metrics.nestingDepth, color: '#ef4444' }, // red-500
        { name: 'Conditions', value: metrics.conditionalCount, color: '#f59e0b' }, // amber-500
        { name: 'Functions', value: metrics.functionCount, color: '#10b981' }, // emerald-500
    ];

    return (
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-5 rounded-2xl flex flex-col w-full h-64 animate-in fade-in slide-in-from-bottom-6 duration-500">
            <h3 className="text-sm text-gray-400 font-medium tracking-wide mb-4">Complexity Distribution (Count)</h3>
            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff15" vertical={false} />
                        <XAxis
                            dataKey="name"
                            stroke="#9ca3af"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="#9ca3af"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            allowDecimals={false}
                        />
                        <Tooltip
                            cursor={{ fill: '#ffffff10' }}
                            contentStyle={{
                                backgroundColor: '#1f2937',
                                border: '1px solid #374151',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]} animationDuration={1500}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
