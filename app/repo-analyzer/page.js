'use client';

import { useState } from 'react';
import Link from 'next/link';
import RepoSummaryPanel from '@/components/RepoSummaryPanel';
import FunctionAnalysisTable from '@/components/FunctionAnalysisTable';

export default function RepoAnalyzer() {
    const [repoUrl, setRepoUrl] = useState('');
    const [metrics, setMetrics] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const analyzeRepo = async () => {
        setLoading(true);
        setError(null);
        setMetrics(null);

        try {
            const response = await fetch('/api/repo-analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ repoUrl })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to analyze repository');
            }

            setMetrics(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen p-6 md:p-12 mb-20 max-w-7xl mx-auto flex flex-col gap-8">
            {/* Navigation Tabs */}
            <div className="flex space-x-4 border-b border-white/10 pb-4">
                <Link href="/" className="px-4 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition border border-transparent text-sm font-semibold tracking-wide">
                    Code Analyzer
                </Link>
                <Link href="/repo-analyzer" className="px-4 py-2 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-sm font-semibold tracking-wide">
                    Repository Analyzer
                </Link>
                <Link href="/history" className="px-4 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition border border-transparent text-sm font-semibold tracking-wide">
                    History
                </Link>
            </div>

            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                        Repository Analyzer
                    </h1>
                    <p className="text-gray-400 mt-2 font-medium">Scan an entire GitHub repository for complexity hotspots and bottlenecks.</p>
                </div>
            </header>

            {/* Search Input Area */}
            <div className="bg-[#1a1b26] border border-white/10 rounded-2xl p-6 shadow-2xl">
                <label className="block text-sm font-semibold text-gray-300 mb-2">GitHub Repository URL</label>
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .08 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
                            </svg>
                        </div>
                        <input
                            type="url"
                            value={repoUrl}
                            onChange={(e) => setRepoUrl(e.target.value)}
                            placeholder="https://github.com/facebook/react"
                            className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl leading-5 bg-[#2d2d2d] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
                        />
                    </div>

                    <button
                        onClick={analyzeRepo}
                        disabled={loading || !repoUrl.trim()}
                        className="relative inline-flex items-center justify-center px-8 py-3 text-sm font-semibold text-white transition-all duration-200 bg-indigo-600 border border-transparent rounded-xl shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] whitespace-nowrap"
                    >
                        {loading ? (
                            <div className="flex items-center gap-2">
                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Scanning Tree...
                            </div>
                        ) : (
                            <>
                                <span className="relative z-10 flex items-center gap-2">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    Analyze Repository
                                </span>
                                <div className="absolute inset-0 h-full w-full border-t border-white/20 rounded-xl"></div>
                            </>
                        )}
                    </button>
                </div>
            </div>

            {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm animate-in fade-in">
                    <span className="font-semibold block mb-1">Scan Failed</span>
                    {error}
                </div>
            )}

            {/* Results Area */}
            {metrics && (
                <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
                    <RepoSummaryPanel summary={metrics} />

                    {metrics.hotspots && metrics.hotspots.length > 0 && (
                        <div className="mt-4">
                            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                                </svg>
                                Complexity Hotspots
                            </h2>
                            <FunctionAnalysisTable functions={metrics.hotspots} />
                        </div>
                    )}
                </div>
            )}

        </main>
    );
}
