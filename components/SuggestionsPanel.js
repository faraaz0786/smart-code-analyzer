'use client';

export default function SuggestionsPanel({ suggestions }) {
    if (!suggestions || suggestions.length === 0) return null;

    return (
        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200 mt-4">
            <h3 className="text-lg font-semibold text-white tracking-wide border-b border-white/10 pb-2 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Refactoring Recommendations
            </h3>

            <div className="grid grid-cols-1 gap-4">
                {suggestions.map((suggestion, idx) => (
                    <div key={idx} className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden hover:bg-white/[0.05] transition-colors p-5">
                        <div className="flex items-start gap-3">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xs font-bold mt-0.5">
                                {idx + 1}
                            </span>
                            <div className="flex-1">
                                <h4 className="text-indigo-300 font-semibold mb-1 text-base">
                                    {suggestion.title}
                                </h4>
                                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                                    {suggestion.explanation}
                                </p>

                                {suggestion.example && (
                                    <div className="mt-3 bg-black/40 rounded-lg p-4 border border-white/5 font-mono text-xs overflow-x-auto">
                                        <pre className="text-gray-400">
                                            <code>{suggestion.example}</code>
                                        </pre>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
