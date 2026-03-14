'use client';

import { useState } from 'react';

function ComplexityBadge({ label, color }) {
    const styles = {
        green: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
        orange: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
        red: 'bg-red-500/15 text-red-400 border-red-500/30',
        purple: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    };
    const cls = styles[color] || styles.purple;
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-md border font-mono text-sm font-semibold ${cls}`}>
            {label}
        </span>
    );
}

export default function OptimizationPanel({ optimization, originalComplexity }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (optimization?.optimizedCode) {
            navigator.clipboard.writeText(optimization.optimizedCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    // Determine badge color based on complexity string
    const getColor = (c) => {
        if (!c) return 'green';
        const n = c.toLowerCase();
        if (n.includes('1') || n.includes('log')) return 'green';
        if (n.includes('n²') || n.includes('n^2') || n.includes('2^n') || n.includes('recursive') || n.includes('n³') || n.includes('n^3')) return 'red';
        if (n.includes('n')) return 'orange';
        return 'purple';
    };

    // STEP 6 — HANDLE NO OPTIMIZATION CASE
    if (!optimization) {
        return (
            <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-4 p-5 bg-[#1e293b]/80 backdrop-blur-md border border-[#334155] rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)]">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-emerald-400 font-semibold text-sm">No major optimization suggestions detected.</p>
                        <p className="text-slate-400 text-xs mt-0.5">Your algorithm already runs at an efficient complexity level.</p>
                    </div>
                </div>
            </div>
        );
    }

    // STEP 5 — ADD CLEAR VISUAL INDICATOR
    return (
        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 p-6 bg-amber-500/10 border border-amber-500/30 rounded-2xl shadow-[0_0_20px_rgba(245,158,11,0.1)]">
            {/* Section Header */}
            <h3 className="text-xl font-bold text-amber-400 tracking-wide border-b border-amber-500/20 pb-3 flex items-center gap-2">
                <span>⚡</span>
                Optimization Opportunity Detected
                <span className="ml-auto text-xs font-semibold text-amber-900 bg-amber-400 px-3 py-1 rounded-full shadow-sm">
                    {optimization.ruleName}
                </span>
            </h3>

            {/* Complexity Comparison */}
            <div className="flex items-center gap-6 p-5 bg-[#0f172a]/50 border border-[#1e293b] rounded-xl mt-2">
                <div className="flex flex-col items-start gap-1">
                    <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Original Complexity</span>
                    <ComplexityBadge label={originalComplexity || 'High'} color={getColor(originalComplexity)} />
                </div>

                <div className="flex flex-col items-center gap-1 px-4">
                    <svg className="w-8 h-8 text-amber-400 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                    <span className="text-[10px] uppercase font-bold text-amber-400/70 tracking-widest">Optimized</span>
                </div>

                <div className="flex flex-col items-start gap-1">
                    <span className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Optimized Complexity</span>
                    <ComplexityBadge label={optimization.improvedComplexity} color="green" />
                </div>
            </div>

            {/* Reason Card */}
            <div className="p-5 bg-[#0f172a]/50 border border-[#1e293b] rounded-xl mt-2">
                <div className="flex flex-col gap-1">
                    <p className="text-slate-300 font-bold text-sm tracking-wide uppercase text-amber-400/80 mb-2">Reason:</p>
                    <p className="text-slate-300 text-sm leading-relaxed">{optimization.reason}</p>
                </div>
            </div>

            {/* Optimized Code Block */}
            <div className="flex flex-col rounded-xl overflow-hidden border border-[#1e293b] mt-2 shadow-lg">
                {/* Code block header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#0f172a] border-b border-[#1e293b]">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Optimized Code:</span>
                    </div>
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-md hover:bg-white/5 border border-transparent hover:border-white/10"
                    >
                        {copied ? (
                            <>
                                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-emerald-400">Copied</span>
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2 2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                Copy
                            </>
                        )}
                    </button>
                </div>

                {/* Code content */}
                <div className="bg-[#0b1120] p-5 overflow-x-auto">
                    <pre className="text-sm text-amber-50/90 font-mono leading-relaxed whitespace-pre">
                        <code>{optimization.optimizedCode}</code>
                    </pre>
                </div>
            </div>
        </div>
    );
}
