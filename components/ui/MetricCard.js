'use client';

import { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useRef } from 'react';

function AnimatedCounter({ value, duration = 1.5 }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Determine the numeric target: extract numbers and decimals
        let targetNum = parseFloat(value);

        // If it's not a valid number (e.g., 'Yes', 'No', 'O(n²)'), don't animate numbers
        if (isNaN(targetNum) || typeof value === 'string' && /[a-zA-Z]/.test(value)) {
            setCount(value);
            return;
        }

        const isInteger = Number.isInteger(targetNum);
        const steps = 30;
        const stepTime = (duration * 1000) / steps;
        const increment = targetNum / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= targetNum) {
                clearInterval(timer);
                setCount(isInteger ? targetNum : targetNum.toFixed(1));
            } else {
                setCount(isInteger ? Math.ceil(current) : current.toFixed(1));
            }
        }, stepTime);

        return () => clearInterval(timer);
    }, [value, duration]);

    return <span>{count}</span>;
}

export default function MetricCard({ title, value, subtext, icon: Icon, delay = 0, color = 'blue' }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });
    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start('visible');
        }
    }, [isInView, controls]);

    const colorMap = {
        blue: 'text-[#38bdf8] bg-[#38bdf8]/10 border-[#38bdf8]/20',
        green: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        orange: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
        purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
        red: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    };

    const currentTheme = colorMap[color] || colorMap.blue;

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay } }
            }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="bg-[#1e293b]/80 backdrop-blur-md border border-[#334155] rounded-2xl p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)] relative overflow-hidden group"
        >
            {/* Subtle Glow Background Effect */}
            <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full blur-3xl opacity-20 transition-opacity duration-300 group-hover:opacity-40 ${currentTheme.split(' ')[0]}`} />

            <div className="flex items-start justify-between relative z-10">
                <div>
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">{title}</p>
                    <h3 className="text-3xl font-bold text-slate-100 flex items-baseline gap-2">
                        <AnimatedCounter value={value} />
                    </h3>
                    {subtext && <p className="text-slate-500 text-xs mt-2">{subtext}</p>}
                </div>

                {Icon && (
                    <div className={`p-3 rounded-xl border ${currentTheme}`}>
                        <Icon className="w-5 h-5" />
                    </div>
                )}
            </div>
        </motion.div>
    );
}
