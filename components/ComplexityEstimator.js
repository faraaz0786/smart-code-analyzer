'use client';

export default function ComplexityEstimator({ bigO }) {
    if (!bigO) return null;

    return (
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl overflow-hidden p-6 animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-md">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Estimated Algorithm Complexity
            </h3>

            <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="shrink-0 flex items-center justify-center p-6 bg-black/40 border border-white/10 rounded-2xl shadow-inner min-w-[200px]">
                    <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 font-mono tracking-tighter">
                        {bigO.complexity}
                    </span>
                </div>

                <div className="flex-1 space-y-3">
                    <p className="text-gray-300 text-lg leading-relaxed">
                        {bigO.explanation}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                        {bigO.loopCount > 0 && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-gray-400 border border-white/10">
                                Loops: {bigO.loopCount}
                            </span>
                        )}
                        {bigO.nestingDepth > 0 && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/5 text-gray-400 border border-white/10">
                                Max Nesting: {bigO.nestingDepth}
                            </span>
                        )}
                        {bigO.recursionDetected && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                                Recursion Detected
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
