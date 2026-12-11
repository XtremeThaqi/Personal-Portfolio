"use client";

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiHome, FiUser } from 'react-icons/fi';
import { MdMail } from 'react-icons/md';
import { CgWorkAlt } from 'react-icons/cg';

const navData = [
    { id: 1, name: 'Home', href: '#home', icon: <FiHome aria-hidden="true" /> },
    { id: 2, name: 'About', href: '#about', icon: <FiUser aria-hidden="true" /> },
    { id: 3, name: 'Work', href: '#projects', icon: <CgWorkAlt aria-hidden="true" /> },
    { id: 4, name: 'Contact', href: '#contact', icon: <MdMail aria-hidden="true" /> },
];

export default function Nav() {
    const [activeTab, setActiveTab] = useState(1);
    const [justClicked, setJustClicked] = useState(false);
    const reduceMotion = useReducedMotion();

    const goTo = (e, item) => {
        e.preventDefault();
        setJustClicked(true);
        setActiveTab(item.id);
        document.querySelector(item.href)?.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start',
        });
    };

    // Scroll-based active tab detection
    useEffect(() => {
        const handleScroll = () => {
            if (justClicked) return;

            const sections = navData.map((item) => document.querySelector(item.href));
            let currentActiveId = 1;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (!section) continue;

                const rect = section.getBoundingClientRect();
                if (rect.top <= 300) {
                    currentActiveId = navData[i].id;
                    break;
                }
            }

            setActiveTab(currentActiveId);
        };

        // Run once on mount
        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [justClicked]);

    useEffect(() => {
        if (justClicked) {
            const timer = setTimeout(() => setJustClicked(false), 1500);
            return () => clearTimeout(timer);
        }
    }, [justClicked]);

    return (
        <motion.nav
            aria-label="Main"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-0 left-0 right-0 p-3 md:p-6 bg-transparent z-50 pointer-events-none overflow-hidden"
        >
            <div className="flex justify-center pointer-events-auto">
                {/* Main container */}
                <div className="relative flex items-center justify-center p-1.5 md:px-10 md:py-[18px] lg:px-12 lg:py-4 border-[#2c2c2c] bg-zinc-900/70 backdrop-blur-md border rounded-2xl w-full max-w-xs md:w-auto md:max-w-5xl mx-auto overflow-hidden">
                    {/* Desktop nav links */}
                    <div className="hidden md:flex items-center gap-10 lg:gap-14">
                        {navData.map((item) => (
                            <motion.a
                                key={item.id}
                                href={item.href}
                                onClick={(e) => goTo(e, item)}
                                aria-current={activeTab === item.id ? 'location' : undefined}
                                onMouseEnter={() => {
                                    if (!justClicked) setActiveTab(item.id);
                                }}
                                className="relative text-base lg:text-lg font-medium text-white/90 hover:text-white transition-colors duration-200"
                            >
                                {item.name}
                                {activeTab === item.id && (
                                    <motion.div
                                        layoutId="activeTabUnderline"
                                        className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-white/80 rounded-full"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 300, damping: 40 }}
                                    />
                                )}
                            </motion.a>
                        ))}
                    </div>

                    {/* Mobile: icons only; each link is named by its aria-label */}
                    <div className="md:hidden flex w-full">
                        {navData.map((item) => {
                            const isActive = activeTab === item.id;
                            return (
                                <motion.a
                                    key={item.id}
                                    href={item.href}
                                    onClick={(e) => goTo(e, item)}
                                    aria-label={item.name}
                                    aria-current={isActive ? 'location' : undefined}
                                    whileTap={{ scale: 0.9 }}
                                    draggable="false"
                                    className={`relative flex h-12 flex-1 items-center justify-center rounded-xl text-2xl transition-colors ${isActive ? 'text-white bg-white/10' : 'text-zinc-400 hover:text-white'}`}
                                >
                                    {item.icon}
                                    <span
                                        aria-hidden="true"
                                        className={`absolute bottom-1 h-0.5 w-4 rounded-full transition-colors ${isActive ? 'bg-red-500' : 'bg-transparent'}`}
                                    />
                                </motion.a>
                            );
                        })}
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}