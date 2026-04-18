import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const floatingBadges = [
    { emoji: '🧠', label: 'Problem Solving',    color: 'bg-blue-50 text-blue-500',      pos: 'top-[15%] left-[-2%]',     anim: { y: [0, -14, 0] }, dur: 4 },
    { emoji: '💡', label: 'Quick Learner',      color: 'bg-amber-50 text-amber-500',    pos: 'bottom-[15%] left-[-2%]',  anim: { y: [0, 12, 0] },  dur: 5.5, delay: 1.5 },
    { emoji: '🚀', label: 'Web Development',    color: 'bg-sky-50 text-sky-500',        pos: 'top-[15%] right-[-2%]',    anim: { y: [0, 18, 0] },  dur: 5, delay: 1 },
    { emoji: '🤝', label: 'Team Collaboration', color: 'bg-rose-50 text-rose-500',      pos: 'bottom-[15%] right-[-2%]', anim: { y: [0, -12, 0] }, dur: 4.8, delay: 0.8 },
];

const Hero = () => {
    const { name, role } = portfolioData.personalInfo;
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const current = role[roleIndex];
        let timeout;
        if (!deleting && displayed.length < current.length)
            timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 75);
        else if (!deleting && displayed.length === current.length)
            timeout = setTimeout(() => setDeleting(true), 2000);
        else if (deleting && displayed.length > 0)
            timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
        else { setDeleting(false); setRoleIndex(p => (p + 1) % role.length); }
        return () => clearTimeout(timeout);
    }, [displayed, deleting, roleIndex, role]);

    return (
        <section id="home" className="min-h-screen flex items-center justify-center bg-mesh relative overflow-hidden pt-20">
            {/* Background orbs */}
            <div className="absolute top-20 right-10 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-100/20 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="flex flex-col items-center"
                >
                    {/* Profile Photo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        className="mb-5 relative"
                    >
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-300 to-blue-400 blur-lg opacity-30 scale-110" />
                        <img
                            src="/dippi.jpg"
                            alt="Dipika Rajput"
                            className="relative w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl shadow-sky-200/60 ring-4 ring-sky-100/50"
                        />
                    </motion.div>

                    {/* Tagline pill */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-sky-100 rounded-full shadow-sm shadow-sky-100 mb-4"
                    >
                        <span className="text-[11px] font-bold text-slate-500 tracking-[0.18em] uppercase">Code · Create · Inspire</span>
                    </motion.div>

                    {/* Main heading */}
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-800 mb-2 leading-[1.15] tracking-tight relative z-20">
                        Hi, I'm <span className="text-gradient">Dipika Rajput</span>
                    </h1>

                    {/* Typing text */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="text-base sm:text-lg font-semibold text-slate-500 mb-2 relative z-20 flex items-center justify-center gap-2"
                    >
                        A passionate{' '}
                        <span className="font-bold text-gradient">{displayed}<span className="animate-pulse text-slate-300">|</span></span>
                    </motion.p>

                    {/* Sub heading */}
                    <p className="text-slate-400 text-xs sm:text-sm mb-7 max-w-sm mx-auto leading-relaxed">
                        Turning ideas into elegant, high-performance web experiences.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-2.5 justify-center relative z-20">
                        <a href="#projects"
                            className="group inline-flex items-center justify-center gap-1.5 px-5 py-2 bg-darknav hover:bg-slate-800 text-white text-xs font-bold rounded-full transition-all duration-300 shadow-md shadow-slate-900/20 hover:-translate-y-0.5"
                        >
                            View My Work
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a href="#contact"
                            className="inline-flex items-center justify-center gap-1.5 px-5 py-2 bg-white text-slate-700 hover:text-primary text-xs font-bold rounded-full border border-slate-200 hover:border-sky-300 transition-all duration-300 shadow-sm hover:-translate-y-0.5"
                        >
                            <Mail className="w-3 h-3" />
                            Contact Me
                        </a>
                    </div>
                </motion.div>

                {/* Floating Badges */}
                {floatingBadges.map(({ emoji, label, color, pos, anim, dur, delay = 0 }, i) => (
                    <motion.div
                        key={i}
                        animate={anim}
                        transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
                        className={`hidden lg:flex absolute ${pos} glass px-3 py-1.5 rounded-full shadow-md items-center gap-1.5 z-10`}
                    >
                        <div className={`w-6 h-6 ${color} rounded-full flex items-center justify-center text-xs`}>{emoji}</div>
                        <div className="text-xs font-bold text-slate-600">{label}</div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Hero;
