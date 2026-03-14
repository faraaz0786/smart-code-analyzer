import React from 'react';

export default function RepoSummaryPanel({ summary }) {
    if (!summary) return null;

    return (
        <div className="bg-[#1a1b26] border border-white/5 p-6 rounded-2xl w-full animate-in fade-in duration-500">
            <h3 className="text-sm font-semibold text-gray-400 mb-6 tracking-wide uppercase flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Repository Complexity Summary
            </h3>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                    <div className="text-xs text-gray-500 mb-1 font-medium">Files Analyzed</div>
                    <div className="text-2xl font-bold text-white">{summary.scannedFileCount}</div>
                    <div className="text-xs text-gray-600 mt-1">/ {summary.totalFilesParsed} Found</div>
                </div>

                <div className="bg-indigo-500/10 rounded-xl p-4 border border-indigo-500/20">
                    <div className="text-xs text-indigo-400/80 mb-1 font-medium">Average Complexity</div>
                    <div className="text-2xl font-bold text-indigo-400">{summary.averageComplexity}</div>
                </div>

                <div className="bg-red-500/10 rounded-xl p-4 border border-red-500/20 lg:col-span-2">
                    <div className="text-xs text-red-400/80 mb-1 font-medium">Highest Complexity File</div>
                    {summary.highestComplexityFile ? (
                        <div>
                            <div className="text-sm font-bold text-red-400 truncate mb-1" title={summary.highestComplexityFile.path}>
                                {summary.highestComplexityFile.path}
                            </div>
                            <div className="text-xs text-red-300 font-mono">
                                Complexity: {summary.highestComplexityFile.complexity} | Loops: {summary.highestComplexityFile.loops}
                            </div>
                        </div>
                    ) : (
                        <div className="text-sm text-gray-500 font-mono mt-2">N/A</div>
                    )}
                </div>
            </div>

            <h4 className="text-xs font-semibold text-gray-500 mb-4 tracking-wide uppercase">File Analysis Breakdown</h4>
            <div className="overflow-x-auto max-h-[400px] overflow-y-auto hide-scrollbar rounded-xl border border-white/5">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-[#2d2d2d] sticky top-0 text-xs uppercase font-semibold text-gray-500 shadow-xl overflow-hidden z-10">
                        <tr>
                            <th scope="col" className="px-5 py-3 rounded-tl-xl rounded-bl-none">File Name</th>
                            <th scope="col" className="px-5 py-3">Functions</th>
                            <th scope="col" className="px-5 py-3">Loops</th>
                            <th scope="col" className="px-5 py-3">Nesting Depth</th>
                            <th scope="col" className="px-5 py-3 rounded-tr-xl rounded-br-none">Estimated Complexity</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-mono text-xs">
                        {summary.files && summary.files.map((file, idx) => (
                            <tr key={idx} className="hover:bg-white/5 transition-colors">
                                <td className="px-5 py-3 font-medium text-white break-all max-w-[200px]">
                                    {file.path.split('/').pop()}
                                    <div className="text-[10px] text-gray-600 truncate" title={file.path}>{file.path}</div>
                                </td>
                                <td className="px-5 py-3">{file.functionsCount}</td>
                                <td className="px-5 py-3">{file.loops}</td>
                                <td className="px-5 py-3">{file.nestingDepth}</td>
                                <td className="px-5 py-3">
                                    <span className={`px-2 py-1 rounded border ${file.complexity.includes('O(1)') ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                                            file.complexity.includes('O(n)') && !file.complexity.includes('²') && !file.complexity.includes('³') && !file.complexity.includes('Recursive') ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                                                file.complexity.includes('Recursive') || file.complexity.includes('2^n') ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' :
                                                    'bg-red-500/10 border-red-500/20 text-red-400'
                                        }`}>
                                        {file.complexity}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
