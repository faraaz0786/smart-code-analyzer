import React from 'react';

export default function PatternSummary({ bigO }) {
    if (!bigO) return null;

    return (
        <div className="bg-[#1a1b26] border border-white/5 p-6 rounded-2xl w-full animate-in fade-in duration-500">
            <h3 className="text-sm font-semibold text-gray-400 mb-4 tracking-wide uppercase">Detected Algorithm Patterns</h3>

            <dl className="grid grid-cols-1 divide-y divide-white/5">
                <div className="py-3 flex justify-between items-center">
                    <dt className="text-sm text-gray-400">Loops detected</dt>
                    <dd className="text-sm font-medium text-white bg-white/5 px-2.5 py-1 rounded-md">{bigO.loopCount}</dd>
                </div>

                <div className="py-3 flex justify-between items-center">
                    <dt className="text-sm text-gray-400">Maximum nesting depth</dt>
                    <dd className="text-sm font-medium text-white bg-white/5 px-2.5 py-1 rounded-md">{bigO.nestingDepth}</dd>
                </div>

                <div className="py-3 flex justify-between items-center">
                    <dt className="text-sm text-gray-400">Recursion</dt>
                    <dd className="text-sm flex flex-col items-end gap-1">
                        {bigO.recursionDetected ? (
                            <>
                                <span className="font-medium text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-md">Yes</span>
                                <span className="text-xs font-mono text-gray-500">Func: {bigO.recursionDetails?.functionName}()</span>
                            </>
                        ) : (
                            <span className="font-medium text-gray-500 bg-white/5 px-2.5 py-1 rounded-md">No</span>
                        )}
                    </dd>
                </div>
            </dl>
        </div>
    );
}
