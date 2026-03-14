'use client';

function ImpactBar({ name, percentage, level, value }) {
    let colorClass = 'bg-green-500';
    if (level === 'High') colorClass = 'bg-red-500';
    else if (level === 'Medium') colorClass = 'bg-yellow-500';

    return (
        <div className="mb-4 last:mb-0 group">
            <div className="flex justify-between items-end mb-1">
                <span className="text-sm font-medium text-gray-300">{name}</span>
                <div className="text-right">
                    <span className="text-xs text-gray-500 mr-2">Impact: {value}</span>
                    <span className="text-xs font-bold text-white">{percentage}%</span>
                </div>
            </div>
            <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden border border-white/5">
                <div
                    className={`${colorClass} h-2 rounded-full transition-all duration-1000 ease-out group-hover:brightness-125`}
                    style={{ width: `${Math.max(percentage, 2)}%` }}
                ></div>
            </div>
        </div>
    );
}

export default function HeatIndicator({ impacts }) {
    if (!impacts || impacts.length === 0) return null;

    return (
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-5 rounded-2xl w-full animate-in fade-in slide-in-from-bottom-8 duration-500 delay-100">
            <h3 className="text-sm text-gray-400 font-medium tracking-wide mb-4">Complexity Contributors</h3>
            <div className="flex flex-col">
                {impacts.map((item, idx) => (
                    <ImpactBar
                        key={idx}
                        name={item.name}
                        percentage={item.percentage}
                        level={item.level}
                        value={item.impactValue.toFixed(1)}
                    />
                ))}
            </div>
        </div>
    );
}
