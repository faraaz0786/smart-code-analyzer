'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Header from './Header';
import Background3D from '../animations/Background3D';

export default function DashboardLayout({ children }) {
    // Desktop: collapsed/expanded (persisted across routes)
    const [isCollapsed, setIsCollapsed] = useState(true);
    // Mobile: drawer open/closed
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    // Auto-collapse sidebar on small screens
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setIsCollapsed(false); // reset to full width for drawer usage
                setIsMobileOpen(false);
            }
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Prevent body scroll when mobile drawer is open
    useEffect(() => {
        if (isMobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isMobileOpen]);

    const toggleCollapsed = useCallback(() => setIsCollapsed((v) => !v), []);
    const openMobile = useCallback(() => setIsMobileOpen(true), []);
    const closeMobile = useCallback(() => setIsMobileOpen(false), []);

    // Sidebar visual width for main content offset on desktop
    const desktopSidebarWidth = isCollapsed ? 72 : 260;

    return (
        <div className="flex bg-[#0f172a] text-slate-300 min-h-screen overflow-hidden font-sans relative">
            {/* 3D ambient background */}
            <Background3D />

            {/* ── Sidebar ──────────────────────────────────────────── */}
            <Sidebar
                isCollapsed={isCollapsed}
                toggleCollapsed={toggleCollapsed}
                isMobileOpen={isMobileOpen}
                closeMobile={closeMobile}
            />

            {/* Spacer for fixed sidebar on desktop - Synced with Sidebar spring */}
            <motion.div
                initial={false}
                animate={{ width: isCollapsed ? 72 : 260 }}
                transition={{ type: "spring", stiffness: 350, damping: 35, mass: 1 }}
                className="hidden md:block flex-shrink-0"
            />

            {/* ── Main content ─────────────────────────────────────── */}
            <div
                className="flex-1 flex flex-col relative z-10 min-w-0"
            >
                <Header
                    toggleMobile={openMobile}
                    toggleCollapsed={toggleCollapsed}
                    isCollapsed={isCollapsed}
                />

                <main className="flex-1 overflow-x-hidden overflow-y-auto">
                    <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
