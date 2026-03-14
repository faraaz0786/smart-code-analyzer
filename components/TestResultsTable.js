import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

export default function TestResultsTable({ results }) {
    if (!results || results.length === 0) {
        return (
            <div className="w-full h-48 flex items-center justify-center border border-[#334155] border-dashed rounded-xl bg-[#1e293b]/30">
                <p className="text-slate-400 text-sm">No tests have been run yet.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-xl border border-[#334155]">
            <table className="w-full text-left border-collapse">
                <thead className="bg-[#1e293b]/80 border-b border-[#334155]">
                    <tr>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Test Name</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Language</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Expected Complexity</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Predicted Complexity</th>
                        <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                    </tr>
                </thead>
                <tbody className="bg-[#0f172a]/50 divide-y divide-[#334155]">
                    {results.map((res, index) => {
                        const isPass = res.status === 'PASS';
                        const isError = res.status === 'ERROR';

                        return (
                            <tr key={index} className="hover:bg-[#1e293b]/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-slate-200">{res.name}</span>
                                    </div>
                                    {/* Placeholder for additional content related to test name */}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="font-mono text-sm text-slate-300">{res.expected}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`font-mono text-sm ${isPass ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        {res.predicted}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    {isPass ? (
                                        <div className="flex items-center gap-1.5 text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full w-max border border-emerald-400/20">
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                            <span className="text-xs font-bold uppercase tracking-wide">Pass</span>
                                        </div>
                                    ) : isError ? (
                                        <div className="flex items-center gap-1.5 text-orange-400 bg-orange-400/10 px-2.5 py-1 rounded-full w-max border border-orange-400/20">
                                            <AlertTriangle className="w-3.5 h-3.5" />
                                            <span className="text-xs font-bold uppercase tracking-wide">Error</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-1.5 text-rose-400 bg-rose-400/10 px-2.5 py-1 rounded-full w-max border border-rose-400/20">
                                            <XCircle className="w-3.5 h-3.5" />
                                            <span className="text-xs font-bold uppercase tracking-wide">Fail</span>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
