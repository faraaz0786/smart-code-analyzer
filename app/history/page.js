'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function HistoryPage() {
    const router = useRouter();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await fetch('/api/history');
                const data = await res.json();
                if (data.success) {
                    setHistory(data.history || []);
                }
            } catch (err) {
                console.error("Failed to fetch history", err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const handleRestoreCode = (codeSnippet, language) => {
        sessionStorage.setItem('restoreCode', codeSnippet);
        sessionStorage.setItem('restoreLanguage', language);
        router.push('/');
    };

    return (
        <main className="min-h-screen p-6 md:p-12 mb-20 max-w-7xl mx-auto flex flex-col gap-8 relative">
            {/* Navigation Tabs */}
            <div className="flex space-x-4 border-b border-white/10 pb-4">
                <Link href="/" className="px-4 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition border border-transparent text-sm font-semibold tracking-wide">
                    Code Analyzer
                </Link>
                <Link href="/repo-analyzer" className="px-4 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition border border-transparent text-sm font-semibold tracking-wide">
                    Repository Analyzer
                </Link>
                <Link href="/history" className="px-4 py-2 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-sm font-semibold tracking-wide">
                    History
                </Link>
            </div>

            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                        Analysis History
                    </h1>
                    <p className="text-gray-400 mt-2 font-medium">Review your latest code snippet analyses stored in MongoDB Atlas.</p>
                </div>
            </header>

            {loading ? (
                <div className="flex items-center justify-center h-64 border border-white/5 rounded-2xl bg-[#1a1b26]">
                    <div className="animate-spin h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
                </div>
            ) : (
                <div className="bg-[#1a1b26] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-[#2d2d2d] text-xs uppercase font-semibold text-gray-500 border-b border-white/5">
                            <tr>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Language</th>
                                <th className="px-6 py-4">Complexity</th>
                                <th className="px-6 py-4">Loops</th>
                                <th className="px-6 py-4">Nesting Depth</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {history.length === 0 ? (
                                <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500">No code analysis history found.</td></tr>
                            ) : (
                                history.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4 text-gray-500">
                                            {new Date(item.createdAt).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 font-mono text-white flex flex-col gap-1">
                                            <div className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                                <span className="uppercase tracking-wider text-xs">{item.language}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded border text-xs font-mono font-medium ${item.complexity?.includes('O(1)') ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                                                item.complexity?.includes('O(n)') && !item.complexity?.includes('²') && !item.complexity?.includes('³') && !item.complexity?.includes('Recursive') ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                                                    item.complexity?.includes('Recursive') || item.complexity?.includes('2^n') ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' :
                                                        'bg-red-500/10 border-red-500/20 text-red-400'
                                                }`}>
                                                {item.complexity || 'Unknown'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-mono">{item.loops}</td>
                                        <td className="px-6 py-4 font-mono">{item.nestingDepth}</td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => setSelectedItem(item)}
                                                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-semibold tracking-wide transition-colors border border-white/10"
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* View Details Modal */}
            {selectedItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="bg-[#1a1b26] border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-[#2d2d2d]/30">
                            <div>
                                <h2 className="text-xl font-bold text-white flex items-center gap-3">
                                    Analysis Details
                                    <span className={`px-2 py-0.5 rounded border text-xs font-mono font-medium ${selectedItem.complexity?.includes('O(1)') ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                                        selectedItem.complexity?.includes('O(n)') && !selectedItem.complexity?.includes('²') && !selectedItem.complexity?.includes('³') && !selectedItem.complexity?.includes('Recursive') ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                                            selectedItem.complexity?.includes('Recursive') || selectedItem.complexity?.includes('2^n') ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' :
                                                'bg-red-500/10 border-red-500/20 text-red-400'
                                        }`}>
                                        {selectedItem.complexity}
                                    </span>
                                </h2>
                                <p className="text-sm text-gray-400 mt-1">{new Date(selectedItem.createdAt).toLocaleString()} • <span className="uppercase text-xs font-mono">{selectedItem.language}</span></p>
                            </div>
                            <button
                                onClick={() => setSelectedItem(null)}
                                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6 hide-scrollbar">

                            {/* Explanation Block */}
                            {selectedItem.explanation && (
                                <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                                    <h3 className="text-sm font-semibold text-blue-400 mb-2 flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Complexity Explanation
                                    </h3>
                                    <p className="text-sm text-blue-100/80 leading-relaxed">{selectedItem.explanation}</p>
                                </div>
                            )}

                            {/* Code Snippet Block */}
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                    <h3 className="text-sm font-semibold text-gray-300">Code Snippet</h3>
                                    <button
                                        onClick={() => handleRestoreCode(selectedItem.codeSnippet, selectedItem.language)}
                                        className="text-xs flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
                                    >
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                        </svg>
                                        Restore in Editor
                                    </button>
                                </div>
                                <div className="bg-[#0d0d0d] border border-white/10 rounded-xl p-4 overflow-x-auto">
                                    <pre className="text-sm font-mono text-gray-300">
                                        <code>{selectedItem.codeSnippet}</code>
                                    </pre>
                                </div>
                            </div>

                            {/* Additional Metadata */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                                <div className="bg-white/5 border border-white/5 rounded-lg p-3 text-center">
                                    <span className="block text-xs text-gray-500 uppercase font-semibold">Loops</span>
                                    <span className="block text-xl font-mono text-white mt-1">{selectedItem.loops}</span>
                                </div>
                                <div className="bg-white/5 border border-white/5 rounded-lg p-3 text-center">
                                    <span className="block text-xs text-gray-500 uppercase font-semibold">Max Depth</span>
                                    <span className="block text-xl font-mono text-white mt-1">{selectedItem.nestingDepth}</span>
                                </div>
                                <div className="bg-white/5 border border-white/5 rounded-lg p-3 text-center md:col-span-2">
                                    <span className="block text-xs text-gray-500 uppercase font-semibold">Recursion Detected</span>
                                    <span className={`block text-xl font-mono mt-1 ${selectedItem.recursionDetected ? 'text-red-400' : 'text-green-400'}`}>
                                        {selectedItem.recursionDetected ? 'Yes' : 'No'}
                                    </span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </main>
    );
}
