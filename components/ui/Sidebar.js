'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Code2,
    GitMerge,
    Clock,
    TestTubes,
    Settings,
    ChevronLeft,
    ChevronRight,
    User,
    X,
} from 'lucide-react';

const navItems = [
    { name: 'Code Analyzer', href: '/', icon: Code2 },
    { name: 'Repo Analyzer', href: '/repo-analyzer', icon: GitMerge },
    { name: 'History', href: '/history', icon: Clock },
    { name: 'Validation Tests', href: '/validation-tests', icon: TestTubes },
];

export default function Sidebar({ isCollapsed, toggleCollapsed, isMobileOpen, closeMobile }) {
    const pathname = usePathname();
    const [isHovered, setIsHovered] = useState(false);

    // Sidebar is expanded if it's either explicitly uncollapsed (pinned) or hovered
    const isExpanded = !isCollapsed || isHovered;

    return (
        <>
            {/* ── Mobile overlay backdrop ─────────────────────────── */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        key="overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={closeMobile}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* ── Sidebar panel ───────────────────────────────────── */}
            <motion.aside
                initial={false}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                animate={{
                    width: isExpanded ? 260 : 72,
                    x: isMobileOpen ? 0 : (typeof window !== 'undefined' && window.innerWidth < 768 ? -260 : 0)
                }}
                transition={{ type: "spring", stiffness: 350, damping: 35, mass: 1 }}
                className={[
                    "fixed md:fixed top-0 left-0 h-screen z-50 flex-shrink-0",
                    "bg-[#0d1526]/95 backdrop-blur-xl",
                    "border-r border-white/5 shadow-[0_0_40px_rgba(0,0,0,0.5)]",
                    "flex flex-col overflow-hidden"
                ].join(' ')}
            >
                {/* ── Header Area (Logo) ───────────────────── */}
                <div className="h-16 flex items-center justify-between px-4 mb-2 flex-shrink-0">
                    <motion.div
                        initial={false}
                        animate={{ gap: isExpanded ? 12 : 0 }}
                        className="flex items-center min-w-0"
                    >
                        <motion.div
                            whileHover={{ scale: 1.1, rotate: 10 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 via-sky-500 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.4)] flex-shrink-0 cursor-pointer border border-white/20"
                        >
                            <Code2 className="w-5 h-5 text-white" />
                        </motion.div>

                        <AnimatePresence mode="wait">
                            {isExpanded && (
                                <motion.span
                                    key="logo-text"
                                    initial={{ opacity: 0, x: -8, filter: 'blur(4px)' }}
                                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, x: -8, filter: 'blur(4px)' }}
                                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    className="font-extrabold text-slate-100 tracking-tight whitespace-nowrap text-base truncate bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400"
                                >
                                    Smart Analyzer
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Mobile close button only */}
                    <button
                        onClick={closeMobile}
                        className="md:hidden text-slate-500 hover:text-white p-2 rounded-xl hover:bg-white/5 transition-all"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* ── Nav items ────────────────────────────────────── */}
                <nav className="flex-1 py-4 px-3 flex flex-col gap-1.5 overflow-y-auto custom-scrollbar">
                    {navItems.map((item, idx) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={closeMobile}
                                className="group/nav relative block"
                            >
                                <motion.div
                                    whileHover={{ x: isExpanded ? 4 : 0 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={[
                                        "flex items-center px-3 py-3 rounded-xl cursor-pointer transition-colors duration-200 relative",
                                        isActive ? "text-sky-400" : "text-slate-400 hover:text-slate-100",
                                        !isExpanded && "justify-center px-0"
                                    ].join(' ')}
                                >
                                    {/* SaaS Floating Active Indicator */}
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeHighlight"
                                            className="absolute inset-0 bg-sky-500/10 border border-sky-500/20 rounded-xl z-0 shadow-[inset_0_0_12px_rgba(56,189,248,0.05)]"
                                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        />
                                    )}

                                    {/* Icon with magnetic effect */}
                                    <motion.div
                                        whileHover={{ scale: 1.2, rotate: 5 }}
                                        className={[
                                            "relative z-10 flex-shrink-0 transition-all duration-300",
                                            isActive
                                                ? "text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]"
                                                : "text-slate-500 group-hover/nav:text-slate-300"
                                        ].join(' ')}
                                    >
                                        <item.icon className="w-5 h-5" />
                                    </motion.div>

                                    {/* Label with staggered entrance */}
                                    <AnimatePresence mode="wait">
                                        {isExpanded && (
                                            <motion.span
                                                key={`label-${item.name}`}
                                                initial={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
                                                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                                                exit={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 400,
                                                    damping: 30,
                                                    delay: idx * 0.03 // Subtle stagger
                                                }}
                                                className="relative z-10 text-[13px] font-semibold whitespace-nowrap ml-3.5 tracking-wide"
                                            >
                                                {item.name}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>

                                    {/* Tooltip for collapsed state */}
                                    {!isExpanded && (
                                        <div className="absolute left-full ml-4 px-3 py-2 bg-slate-900/90 backdrop-blur-md border border-white/10 text-white text-[11px] font-bold rounded-lg shadow-2xl opacity-0 group-hover/nav:opacity-100 translate-x-1 group-hover/nav:translate-x-0 transition-all duration-300 pointer-events-none z-[60] tracking-widest uppercase">
                                            {item.name}
                                        </div>
                                    )}
                                </motion.div>
                            </Link>
                        );
                    })}
                </nav>

                {/* ── Bottom Section (Profile) ───────────────────── */}
                <div className="p-4 border-t border-white/5 bg-white/[0.02]">
                    <motion.div
                        animate={{
                            flexDirection: isExpanded ? "row" : "column",
                            gap: isExpanded ? 12 : 16
                        }}
                        className="flex items-center"
                    >
                        {/* Avatar */}
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="relative flex-shrink-0"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1e293b] to-[#334155] border border-white/10 flex items-center justify-center cursor-pointer hover:border-sky-500/40 transition-all duration-300 shadow-xl group/avatar overflow-hidden">
                                <div className="absolute inset-0 bg-sky-500/0 group-hover/avatar:bg-sky-500/5 transition-colors" />
                                <User className="w-5 h-5 text-slate-300 relative z-10" />
                            </div>
                            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-[3px] border-[#0d1526] shadow-sm" />
                        </motion.div>

                        {/* Info */}
                        <AnimatePresence>
                            {isExpanded && (
                                <motion.div
                                    key="profile-info"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className="flex flex-col overflow-hidden"
                                >
                                    <span className="text-sm font-bold text-slate-100 truncate leading-tight">Elite Developer</span>
                                    <span className="text-[10px] font-bold text-sky-500/80 uppercase tracking-tighter">Enterprise Plan</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

                <style jsx global>{`
                    .custom-scrollbar::-webkit-scrollbar {
                        width: 4px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-track {
                        background: transparent;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb {
                        background: rgba(255, 255, 255, 0.05);
                        border-radius: 10px;
                    }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                        background: rgba(255, 255, 255, 0.1);
                    }
                `}</style>
            </motion.aside>
        </>
    );
}
