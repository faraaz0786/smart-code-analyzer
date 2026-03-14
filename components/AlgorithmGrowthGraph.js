import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts';

export default function AlgorithmGrowthGraph({ complexity }) {
    const data = [];

    // Generate sample data points for theoretical curves targeting n up to 10
    // to give a clean visualization
    for (let n = 1; n <= 10; n++) {
        data.push({
            name: `n=${n}`,
            'O(1)': 1,
            'O(log n)': Math.log2(n + 1), // Using n+1 to avoid log(1)=0 being invisible
            'O(n)': n,
            'O(n log n)': n * Math.log2(n + 1),
            'O(n²)': n * n,
        });
    }

    const curves = [
        { key: 'O(1)', color: '#10b981', exactDetect: 'O(1)' },
        { key: 'O(log n)', color: '#3b82f6', exactDetect: 'O(log n)' },
        { key: 'O(n)', color: '#8b5cf6', exactDetect: 'O(n)' },
        { key: 'O(n log n)', color: '#f59e0b', exactDetect: 'O(n log n)' },
        { key: 'O(n²)', color: '#ef4444', exactDetect: 'O(n²)' },
    ];

    // Determine which curve is active based on the 'complexity' string passed down from bigO
    let activeKey = null;
    if (complexity.includes('O(1)')) activeKey = 'O(1)';
    else if (complexity.includes('O(n²)')) activeKey = 'O(n²)';
    else if (complexity.includes('O(n log n)')) activeKey = 'O(n log n)'; // Check before O(log n)
    else if (complexity.includes('O(log n)')) activeKey = 'O(log n)';
    else if (complexity.includes('O(n)') && !complexity.includes('O(n log n)')) activeKey = 'O(n)';

    return (
        <div className="bg-[#1a1b26] border border-white/5 p-6 rounded-2xl w-full h-[300px] animate-in fade-in duration-500">
            <h3 className="text-sm font-semibold text-gray-400 mb-4 tracking-wide uppercase">
                Algorithm Growth Visualization
            </h3>
            <div className="w-full h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis
                            dataKey="name"
                            stroke="#52525b"
                            fontSize={10}
                            tickLine={false}
                        />
                        <YAxis
                            stroke="#52525b"
                            fontSize={10}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                            itemStyle={{ fontSize: 12 }}
                            labelStyle={{ color: '#a1a1aa', fontSize: 12, marginBottom: '4px' }}
                        />
                        <Legend wrapperStyle={{ fontSize: '11px', color: '#a1a1aa' }} />

                        {curves.map(curve => {
                            const isActive = activeKey === curve.key;
                            return (
                                <Line
                                    key={curve.key}
                                    type="monotone"
                                    dataKey={curve.key}
                                    stroke={curve.color}
                                    strokeWidth={isActive ? 3 : 1}
                                    dot={false}
                                    opacity={isActive ? 1 : 0.2}
                                />
                            );
                        })}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
