'use client';

import { Github, Menu, PanelLeftOpen, PanelLeftClose } from 'lucide-react';
import Link from 'next/link';

export default function Header({ toggleMobile, toggleCollapsed, isCollapsed }) {
    return (
        <header className="h-16 sticky top-0 z-30 bg-[#0b1120]/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-4 md:px-6 flex-shrink-0">

            {/* Left — hamburger (mobile) / collapse toggle (desktop) + title */}
            <div className="flex items-center gap-3">

                {/* Mobile hamburger */}
                <button
                    onClick={toggleMobile}
                    className="md:hidden text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                    aria-label="Open menu"
                >
                    <Menu className="w-5 h-5" />
                </button>

                {/* Page title */}
                <h1 className="text-base font-semibold text-slate-100 tracking-tight flex items-center gap-2">
                    Smart Code Analyzer
                    <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-sky-500/10 text-sky-400 border border-sky-500/20">
                        Beta
                    </span>
                </h1>
            </div>

            {/* Right — actions */}
            <div className="flex items-center gap-2 sm:gap-3">
                <Link
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:flex items-center gap-2 text-sm text-slate-400 hover:text-white font-medium transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-800"
                >
                    <Github className="w-4 h-4" />
                    <span>Star on GitHub</span>
                </Link>

                {/* Help button */}
                <button
                    className="text-slate-500 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                    aria-label="Help"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </button>
            </div>

            {/* Bottom gradient line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent pointer-events-none" />
        </header>
    );
}
