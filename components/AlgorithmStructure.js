import React from 'react';

function LoopNode({ node, level = 0 }) {
    return (
        <div className="flex flex-col">
            <div
                className={`flex items-center gap-3 py-2 px-3 rounded-lg border border-white/5 
                ${level === 0 ? 'bg-blue-500/10 text-blue-300' : 'bg-orange-500/10 text-orange-300'}`}
                style={{ marginLeft: `${level * 24}px`, marginTop: '8px' }}
            >
                {level === 0 ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                ) : (
                    <svg className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                    </svg>
                )}
                <span className="font-mono text-sm tracking-wide">
                    {level === 0 ? 'Loop' : 'Nested Loop'} <span className="opacity-50 text-xs ml-2">(lines {node.startLine}-{node.endLine})</span>
                </span>
            </div>

            {
                node.children && node.children.map((child, idx) => (
                    <LoopNode key={idx} node={child} level={level + 1} />
                ))
            }
        </div >
    );
}

export default function AlgorithmStructure({ loopTree = [], recursionDetails = null }) {
    if (loopTree.length === 0 && !recursionDetails) {
        return (
            <div className="bg-[#1a1b26] border border-white/5 p-6 rounded-2xl w-full">
                <h3 className="text-sm font-semibold text-gray-400 mb-2 tracking-wide uppercase">Algorithm Structure</h3>
                <p className="text-gray-500 text-sm">No complex loop or recursive structures detected.</p>
            </div>
        );
    }

    return (
        <div className="bg-[#1a1b26] border border-white/5 p-6 rounded-2xl w-full animate-in fade-in duration-500">
            <h3 className="text-sm font-semibold text-gray-400 mb-4 tracking-wide uppercase">Algorithm Structure</h3>

            <div className="flex flex-col space-y-2 relative">
                {loopTree.length > 0 && (
                    <div className="mb-4">
                        {loopTree.map((node, idx) => (
                            <LoopNode key={idx} node={node} level={0} />
                        ))}
                    </div>
                )}

                {recursionDetails && (
                    <div className="flex items-center gap-3 py-3 px-4 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 mt-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        <div>
                            <span className="font-semibold block text-sm">Recursion detected</span>
                            <span className="font-mono text-xs opacity-80">function: {recursionDetails.functionName}()</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
