'use client';

import { useState } from 'react';
import { Play, Activity, CheckCircle2, XCircle, TestTubes } from 'lucide-react';
import { motion } from 'framer-motion';

import { complexityTests } from '@/tests/complexityTests';
import TestResultsTable from '@/components/TestResultsTable';
import MetricCard from '@/components/ui/MetricCard';

export default function ValidationTestsPage() {
    const [results, setResults] = useState([]);
    const [isRunning, setIsRunning] = useState(false);

    const runTests = async () => {
        setIsRunning(true);
        setResults([]);

        let currentResults = [];

        for (const test of complexityTests) {
            try {
                const response = await fetch('/api/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ code: test.code, language: test.language })
                });

                if (!response.ok) throw new Error('API Error');

                const data = await response.json();
                const predicted = data.bigO?.complexity || 'Unknown';

                const status = predicted === test.expectedComplexity ? 'PASS' : 'FAIL';

                currentResults.push({
                    name: test.name,
                    language: test.language,
                    expected: test.expectedComplexity,
                    predicted: predicted,
                    status: status
                });
            } catch (err) {
                currentResults.push({
                    name: test.name,
                    language: test.language,
                    expected: test.expectedComplexity,
                    predicted: 'Error',
                    status: 'ERROR'
                });
            }

            setResults([...currentResults]);
        }

        setIsRunning(false);
    };

    const totalTests = complexityTests.length;
    const passedCount = results.filter(r => r.status === 'PASS').length;
    const failedCount = results.filter(r => r.status === 'FAIL' || r.status === 'ERROR').length;
    const accuracy = results.length > 0 ? Math.round((passedCount / results.length) * 100) : 0;

    return (
        <div className="flex flex-col gap-8 pb-12">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3 tracking-tight">
                        <div className="p-2 bg-indigo-500/20 rounded-lg">
                            <TestTubes className="w-6 h-6 text-indigo-400" />
                        </div>
                        Automated Validation Tests
                    </h2>
                    <p className="text-slate-400 mt-2 text-sm max-w-2xl leading-relaxed">
                        Run rigorous validation algorithms spanning JavaScript, Python, Java, and C++ to strictly verify
                        that the analytical parsing engine accurately identifies Time Complexities.
                    </p>
                </div>

                <button
                    onClick={runTests}
                    disabled={isRunning}
                    className="flex items-center justify-center gap-2 px-6 py-2.5 bg-indigo-500 text-white text-sm font-semibold rounded-lg hover:bg-indigo-400 transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] disabled:opacity-50 disabled:shadow-none whitespace-nowrap h-max"
                >
                    {isRunning ? (
                        <>
                            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Running Validation...
                        </>
                    ) : (
                        <>
                            <Play className="w-4 h-4 fill-current" /> Execute Run
                        </>
                    )}
                </button>
            </div>

            {/* Stats Summary Panel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    title="Total Payload"
                    value={totalTests}
                    subtext="Configured test scenarios"
                    icon={Activity}
                    color="blue"
                    delay={0}
                />
                <MetricCard
                    title="Passed Core"
                    value={passedCount}
                    subtext="Correct predictions"
                    icon={CheckCircle2}
                    color="green"
                    delay={0.1}
                />
                <MetricCard
                    title="Failing Paths"
                    value={failedCount}
                    subtext="Incorrect thresholds"
                    icon={XCircle}
                    color="red"
                    delay={0.2}
                />
                <MetricCard
                    title="Accuracy"
                    value={`${accuracy}%`}
                    subtext="Total detection confidence"
                    icon={TestTubes}
                    color={accuracy > 80 ? 'green' : accuracy > 50 ? 'orange' : 'red'}
                    delay={0.3}
                />
            </div>

            {/* Table Results */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-4 bg-[#1e293b]/50 backdrop-blur-md p-6 rounded-2xl border border-[#334155] shadow-lg"
            >
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-bold text-slate-200">Execution Matrix</h3>
                    <span className="text-xs font-semibold text-slate-500 bg-[#0f172a] px-3 py-1 rounded-full border border-[#334155]">
                        Strict Mode
                    </span>
                </div>
                <TestResultsTable results={results} />
            </motion.div>
        </div>
    );
}
