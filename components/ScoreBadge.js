'use client';

export default function ScoreBadge({ score }) {
    if (score === undefined || score === null) return null;

    let colorClass = 'from-green-500 to-emerald-400';
    let level = 'Low Complexity';
    let glowClass = 'shadow-green-500/30';

    if (score >= 60) {
        colorClass = 'from-red-500 to-rose-400';
        level = 'High Complexity';
        glowClass = 'shadow-red-500/30';
    } else if (score >= 30) {
        colorClass = 'from-yellow-400 to-amber-500';
        level = 'Moderate Complexity';
        glowClass = 'shadow-yellow-500/30';
    }

    return (
        <div className={`flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 shadow-xl transition-all duration-300 hover:bg-white/10 w-full animate-in fade-in slide-in-from-top-4`}>
            <div className={`relative flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${colorClass} shadow-lg ${glowClass} shrink-0`}>
                <div className="absolute inset-1 rounded-full bg-[#1e1e1e] flex items-center justify-center">
                    <span className="text-2xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-br tracking-tighter">{score}</span>
                </div>
            </div>
            <div>
                <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Overall Score</h3>
                <p className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${colorClass}`}>
                    {level}
                </p>
                <p className="text-xs text-gray-500 mt-1 max-w-[200px]">
                    Based on structural metrics, control flow density, and code length.
                </p>
            </div>
        </div>
    );
}
