import React, { useState } from 'react';

export default function FunctionAnalysisTable({ functions = [] }) {
    const [sortOrder, setSortOrder] = useState('descending');

    if (!functions || functions.length === 0) {
        return null; // hide if no functions detected
    }

    // Rough complexity ranking helper for sorting
    const getComplexityRank = (complexityStr) => {
        const order = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n³)', 'O(n^4)', 'O(2^n)', 'O(n) Recursive'];
        let rank = order.indexOf(complexityStr);
        if (rank === -1) {
            // Unmapped fallback: 
            if (complexityStr.includes('³') || complexityStr.includes('^3')) rank = 5;
            else if (complexityStr.includes('²') || complexityStr.includes('^2')) rank = 4;
            else if (complexityStr.includes('log n')) rank = 3;
            else rank = 2; // Default to O(n) average
        }
        return rank;
    };

    const sortedFunctions = [...functions].sort((a, b) => {
        const rankA = getComplexityRank(a.complexity);
        const rankB = getComplexityRank(b.complexity);
        return sortOrder === 'descending' ? rankB - rankA : rankA - rankB;
    });

    return (
        <div className="bg-[#1a1b26] border border-white/5 rounded-2xl w-full overflow-hidden animate-in fade-in duration-500">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="text-sm font-semibold text-gray-400 tracking-wide uppercase">Function Analysis</h3>
                <button
                    onClick={() => setSortOrder(prev => prev === 'descending' ? 'ascending' : 'descending')}
                    className="text-xs flex items-center gap-1 text-gray-500 hover:text-white transition-colors"
                >
                    Sort by Complexity
                    <svg className={`w-3 h-3 transform transition-transform ${sortOrder === 'descending' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-white/5 text-xs uppercase font-semibold text-gray-500">
                        <tr>
                            <th scope="col" className="px-6 py-3">Function Name</th>
                            <th scope="col" className="px-6 py-3">Loops</th>
                            <th scope="col" className="px-6 py-3">Nesting Depth</th>
                            <th scope="col" className="px-6 py-3">Estimated Complexity</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-mono text-xs">
                        {sortedFunctions.map((func, idx) => (
                            <tr key={idx} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 font-medium text-white break-all">
                                    {func.name}()
                                    {func.filePath && <div className="text-[10px] items-center text-gray-500 font-normal tracking-wide mt-1 truncate max-w-[200px]" title={func.filePath}>{func.filePath}</div>}
                                </td>
                                <td className="px-6 py-4">
                                    {func.loops}
                                </td>
                                <td className="px-6 py-4">
                                    {func.nestingDepth}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded border ${func.complexity.includes('O(1)') ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                                        func.complexity.includes('O(n)') && !func.complexity.includes('²') && !func.complexity.includes('³') && !func.complexity.includes('Recursive') ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                                            func.complexity.includes('Recursive') || func.complexity.includes('2^n') ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' :
                                                'bg-red-500/10 border-red-500/20 text-red-400'
                                        }`}>
                                        {func.complexity}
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
