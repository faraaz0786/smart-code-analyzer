'use client';

const severityStyles = {
    High: {
        container: 'bg-red-500/5 border-red-500/20',
        header: 'bg-red-500/10 text-red-400',
        badge: 'bg-red-500/20 text-red-300 border-red-500/30',
        text: 'text-red-200/90',
        icon: (
            <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
        )
    },
    Medium: {
        container: 'bg-yellow-500/5 border-yellow-500/20',
        header: 'bg-yellow-500/10 text-yellow-400',
        badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
        text: 'text-yellow-200/90',
        icon: (
            <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    Low: {
        container: 'bg-blue-500/5 border-blue-500/20',
        header: 'bg-blue-500/10 text-blue-400',
        badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
        text: 'text-blue-200/90',
        icon: (
            <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        )
    }
};

export default function IssuesPanel({ issues }) {
    if (!issues || issues.length === 0) {
        return (
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-xl animate-in fade-in duration-500 flex items-center gap-3 shadow-sm">
                <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-emerald-400 font-medium">No maintainability issues detected. Great job!</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100 mt-2">
            <h3 className="text-lg font-semibold text-white tracking-wide border-b border-white/10 pb-2">Detected Code Smells</h3>
            <div className="grid grid-cols-1 gap-3">
                {issues.map((issue, idx) => {
                    const style = severityStyles[issue.severity] || severityStyles.Medium;

                    return (
                        <div key={idx} className={`border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg ${style.container}`}>
                            <div className={`px-4 py-3 flex items-start gap-3`}>
                                <div className={`mt-0.5 ${style.header.split(' ')[1]}`}>
                                    {style.icon}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <h4 className={`font-semibold text-sm ${style.header.split(' ')[1]}`}>{issue.type}</h4>
                                        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium tracking-wide uppercase ${style.badge}`}>
                                            {issue.severity}
                                        </span>
                                    </div>
                                    <p className={`text-sm leading-relaxed ${style.text}`}>
                                        {issue.message}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
