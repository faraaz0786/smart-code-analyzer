'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Play, Activity, Repeat, Code2, AlertTriangle, Flame, ChevronDown, FileCode2, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Implemented UI Modules
import MetricCard from '@/components/ui/MetricCard';
import HistoryPanel from '@/components/ui/HistoryPanel';
import VisualizationPanel from '@/components/ui/VisualizationPanel';

// Existing Components
import OptimizationPanel from '@/components/OptimizationPanel';
import FunctionAnalysisTable from '@/components/FunctionAnalysisTable';
import IssuesPanel from '@/components/IssuesPanel';
import SuggestionsPanel from '@/components/SuggestionsPanel';
import ScoreBadge from '@/components/ScoreBadge';
import MetricsChart from '@/components/MetricsChart';
import HeatIndicator from '@/components/HeatIndicator';

const CodeEditor = dynamic(() => import('@/components/CodeEditor'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[500px] flex items-center justify-center bg-[#1e293b]/50 rounded-2xl border border-[#334155] animate-pulse">
      <span className="flex items-center gap-2 text-slate-500 font-mono text-sm">
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Initializing Editor...
      </span>
    </div>
  )
});

const DEFAULT_CODE = ``;

const SAMPLES = {
  linear: `function calculateTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`,
  nested: `function findDuplicates(arr) {
  const duplicates = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
        duplicates.push(arr[i]);
      }
    }
  }
  return duplicates;
}`,
  recursion: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}`
};

export default function Dashboard() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [language, setLanguage] = useState('javascript');
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const restoreCode = sessionStorage.getItem('restoreCode');
    const restoreLanguage = sessionStorage.getItem('restoreLanguage');
    if (restoreCode && restoreLanguage) {
      setCode(restoreCode);
      setLanguage(restoreLanguage);
      sessionStorage.removeItem('restoreCode');
      sessionStorage.removeItem('restoreLanguage');
    }
  }, []);

  const analyzeCode = async () => {
    setLoading(true);
    setError(null);
    setMetrics(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to analyze code');
      setMetrics(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 pb-12">

      {/* Top Grid: Editor & History */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">

        {/* Module 1: Code Editor Workspace */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col bg-[#1e293b]/80 backdrop-blur-md border border-[#334155] rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)] overflow-hidden relative z-10"
        >
          {/* Editor Toolbar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#334155] bg-[#0f172a]/50">
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="h-4 w-px bg-slate-700 mx-2 hidden sm:block" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-sm font-semibold text-slate-300 focus:outline-none cursor-pointer hover:text-white"
              >
                <option value="javascript" className="bg-[#1e293b]">JavaScript</option>
                <option value="python" className="bg-[#1e293b]">Python</option>
                <option value="java" className="bg-[#1e293b]">Java</option>
                <option value="cpp" className="bg-[#1e293b]">C++</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              {/* Sample Loader Dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1e293b] hover:bg-[#334155] border border-[#334155] text-slate-300 text-xs font-semibold rounded-md transition-colors shadow-sm">
                  Load Sample <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-[#1e293b] border border-[#334155] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 py-1 overflow-hidden transform origin-top-right group-hover:scale-100 scale-95">
                  <button onClick={() => setCode(SAMPLES.linear)} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-[#334155] hover:text-white transition-colors border-b border-[#334155]/50">Linear Loop Example</button>
                  <button onClick={() => setCode(SAMPLES.nested)} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-[#334155] hover:text-white transition-colors border-b border-[#334155]/50">Nested Loop Example</button>
                  <button onClick={() => setCode(SAMPLES.recursion)} className="w-full text-left px-4 py-2.5 text-xs text-slate-300 hover:bg-[#334155] hover:text-white transition-colors">Recursion Example</button>
                </div>
              </div>

              <button
                onClick={analyzeCode}
                disabled={loading || !code.trim()}
                className="flex items-center gap-2 px-4 sm:px-5 py-2 bg-[#38bdf8] bg-indigo-500 text-white text-sm font-semibold rounded-lg hover:bg-indigo-400 transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)] disabled:opacity-50 disabled:shadow-none"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" /> <span className="hidden sm:inline">Run Analysis</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Editor Canvas Container */}
          <div className="h-[300px] sm:h-[400px] lg:h-[500px] w-full bg-[#0f172a] relative">
            <CodeEditor
              code={code}
              setCode={setCode}
              language={language}
              patterns={metrics?.bigO?.patterns || []}
            />

            {/* Empty State Overlay */}
            {(!code || code.trim() === '') && (
              <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center bg-[#0f172a]/40 backdrop-blur-[1px] z-10 transition-opacity duration-300">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center gap-3 text-slate-400 bg-[#1e293b]/80 border border-[#334155] px-6 py-5 rounded-2xl shadow-xl backdrop-blur-md"
                >
                  <FileCode2 className="w-8 h-8 text-[#38bdf8]/70" />
                  <p className="text-sm font-medium tracking-wide text-slate-300">Paste your code to analyze algorithm complexity.</p>
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="text-[#38bdf8] mt-1"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </motion.div>
                </motion.div>
              </div>
            )}
          </div>

          {error && (
            <div className="px-4 py-3 bg-rose-500/10 border-t border-rose-500/20 text-rose-400 text-sm flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </motion.div>

        {/* Module 5: History Panel Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <HistoryPanel />
        </motion.div>
      </div>

      <AnimatePresence>
        {!metrics && !loading && !error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center p-12 border border-[#334155] border-dashed rounded-3xl bg-[#1e293b]/30 backdrop-blur-sm relative overflow-hidden hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#38bdf8]/5 to-transparent pointer-events-none" />
            <div className="w-16 h-16 rounded-2xl bg-[#38bdf8]/10 border border-[#38bdf8]/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(56,189,248,0.15)]">
              <Code2 className="w-8 h-8 text-[#38bdf8]" />
            </div>
            <h3 className="text-xl font-bold text-slate-100 mb-2">Awaiting Code Input</h3>
            <p className="text-slate-400 text-center max-w-sm text-sm leading-relaxed">
              Paste your function in the editor above and hit run to map out algorithmic complexity and optimization paths.
            </p>
          </motion.div>
        )}

        {metrics && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8"
          >
            {/* Module 2: Key Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Estimated Big O"
                value={metrics.bigO?.complexity || 'O(1)'}
                subtext="Time complexity baseline"
                icon={Activity}
                color="blue"
                delay={0}
              />
              <MetricCard
                title="Loops Detected"
                value={metrics.bigO?.loopCount || 0}
                subtext="Total iterations"
                icon={Repeat}
                color="orange"
                delay={0.1}
              />
              <MetricCard
                title="Max Nesting"
                value={metrics.bigO?.nestingDepth || 0}
                subtext="Deepest block depth"
                icon={Flame}
                color="red"
                delay={0.2}
              />
              <MetricCard
                title="Recursion"
                value={metrics.bigO?.recursionDetails?.length > 0 ? 'Detected' : 'None'}
                subtext="Self-calling functions"
                icon={Repeat}
                color={metrics.bigO?.recursionDetails?.length > 0 ? 'red' : 'green'}
                delay={0.3}
              />
            </div>

            {/* Module 3: Optimization Suggestions */}
            <OptimizationPanel
              optimization={metrics.optimization}
              originalComplexity={metrics.bigO?.complexity}
            />

            {/* Module 4: Visualizations */}
            <VisualizationPanel bigO={metrics.bigO} />

            {/* Additional Javascript specific insights */}
            {metrics.language === 'javascript' && (
              <div className="flex flex-col gap-6">
                <ScoreBadge score={metrics.score} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <MetricsChart metrics={metrics} />
                  <HeatIndicator impacts={metrics.impacts} />
                </div>
                <IssuesPanel issues={metrics.issues} />
                <SuggestionsPanel suggestions={metrics.suggestions} />
              </div>
            )}

            {/* Multi-language Function Breakdown */}
            {metrics.functions && metrics.functions.length > 0 && (
              <FunctionAnalysisTable functions={metrics.functions} />
            )}

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
