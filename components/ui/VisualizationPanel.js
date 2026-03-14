'use client';

import AlgorithmGrowthGraph from '@/components/AlgorithmGrowthGraph';
import AlgorithmStructure from '@/components/AlgorithmStructure';

export default function VisualizationPanel({ bigO }) {
    if (!bigO) return null;

    return (
        <div className="flex flex-col md:flex-row gap-6 min-h-[360px]">
            {/* Left: Growth Graph */}
            <div className="flex-1 bg-[#1e293b]/90 backdrop-blur-md border border-[#334155] rounded-2xl p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)]">
                <h3 className="text-sm font-semibold text-slate-200 mb-4 tracking-wide uppercase flex items-center gap-2">
                    <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                    </svg>
                    Algorithm Growth Visualization
                </h3>
                <div className="h-[300px] w-full">
                    <AlgorithmGrowthGraph complexity={bigO.complexity} />
                </div>
            </div>

            {/* Right: Structure Tree */}
            <div className="flex-[0.8] bg-[#1e293b]/80 backdrop-blur-md border border-[#334155] rounded-2xl p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)] overflow-y-auto hide-scrollbar">
                <h3 className="text-sm font-semibold text-slate-200 mb-4 tracking-wide uppercase flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
                    Algorithm Structure
                </h3>
                <AlgorithmStructure loopTree={bigO.loopTree} recursionDetails={bigO.recursionDetails} />
            </div>
        </div>
    );
}
