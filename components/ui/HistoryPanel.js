'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function HistoryPanel() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/history')
            .then((res) => res.json())
            .then((data) => {
                if (data.history) {
                    // Take only the top 5
                    setHistory(data.history.slice(0, 5));
                }
            })
            .catch((err) => console.error("Failed to load history:", err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="bg-[#1e293b]/90 backdrop-blur-md border border-[#334155] rounded-2xl flex flex-col overflow-hidden h-full shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)]">
            <div className="px-5 py-4 border-b border-[#334155] flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 uppercase tracking-wide">
                    <Clock className="w-4 h-4 text-indigo-400" />
                    Recent Analysis
                </h3>
                <Link
                    href="/history"
                    className="text-xs font-medium text-[#38bdf8] hover:text-white transition-colors flex items-center gap-1"
                >
                    View All <ExternalLink className="w-3 h-3" />
                </Link>
            </div>

            <div className="flex-1 overflow-y-auto hide-scrollbar p-0">
                {loading ? (
                    <div className="flex items-center justify-center h-full p-8">
                        <div className="w-5 h-5 border-2 border-[#38bdf8] border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : history.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-8 text-center h-full">
                        <Clock className="w-8 h-8 text-slate-600 mb-3" />
                        <p className="text-sm text-slate-400">No recent history.</p>
                    </div>
                ) : (
                    <div className="flex flex-col">
                        {history.map((item, idx) => (
                            <motion.div
                                key={item._id || idx}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="group flex items-center justify-between px-5 py-3.5 border-b border-[#334155]/50 hover:bg-[#334155]/30 transition-colors cursor-default last:border-0"
                            >
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                        <span className="text-xs font-bold text-slate-200 uppercase tracking-widest">{item.language}</span>
                                    </div>
                                    <span className="text-[10px] text-slate-500">
                                        {new Date(item.createdAt).toLocaleString()}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-mono text-[#38bdf8] bg-[#38bdf8]/10 px-2.5 py-1 rounded-md border border-[#38bdf8]/20">
                                        {item.complexity}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
