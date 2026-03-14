'use client';

function MetricCard({ title, value, colorClass, description }) {
    return (
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-5 rounded-2xl flex flex-col justify-start items-start relative overflow-hidden group transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 shadow-lg hover:shadow-xl h-full">
            <div className={`absolute -right-6 -top-6 w-24 h-24 blur-3xl rounded-full opacity-20 group-hover:opacity-40 transition-opacity ${colorClass}`}></div>
            <span className="text-sm text-gray-400 font-medium tracking-wide mb-1 z-10">{title}</span>
            <span className="text-4xl font-bold text-white z-10 font-mono tracking-tight mb-2">{value}</span>
            {description && (
                <p className="text-xs text-gray-500 mt-auto pt-3 border-t border-white/5 z-10 leading-relaxed w-full">
                    {description}
                </p>
            )}
        </div>
    );
}

export default function MetricsPanel({ metrics }) {
    if (!metrics) return null;

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
            <MetricCard
                title="Cyclomatic Complexity"
                value={metrics.cyclomaticComplexity}
                colorClass="bg-purple-500"
                description="Number of independent control flow paths."
            />
            <MetricCard
                title="Lines of Code"
                value={metrics.linesOfCode}
                colorClass="bg-blue-500"
                description="Total physical lines (excluding empty lines)."
            />
            <MetricCard
                title="Nesting Depth"
                value={metrics.nestingDepth}
                colorClass="bg-red-500"
                description="Maximum depth of nested control structures."
            />
            <MetricCard
                title="Functions"
                value={metrics.functionCount}
                colorClass="bg-emerald-500"
                description="Total number of functions/methods."
            />
            <MetricCard
                title="Conditions"
                value={metrics.conditionalCount}
                colorClass="bg-amber-500"
                description="Total 'if' or ternary conditional checks."
            />
        </div>
    );
}
