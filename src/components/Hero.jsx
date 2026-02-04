import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Hero = () => {
    const { name, role, bio } = portfolioData.personalInfo;

    return (
        <section id="home" className="min-h-screen flex items-center pt-16 pb-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>

            {/* Decorative blobs */}
            <div className="absolute top-20 right-0 w-72 h-72 bg-sky-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-0 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left order-2 lg:order-1"
                    >
                        <h2 className="text-sky-400 font-medium text-base sm:text-lg mb-3 sm:mb-4 tracking-wide">Hello, I'm</h2>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                            {name}
                        </h1>
                        <h3 className="text-xl sm:text-2xl md:text-3xl text-slate-300 mb-4 sm:mb-6 font-light">
                            <span className="text-sky-400 font-semibold">{role}</span>
                        </h3>
                        <p className="text-slate-400 text-base sm:text-lg mb-6 sm:mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                            {bio}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                            <a
                                href="#projects"
                                className="group px-6 sm:px-8 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-full font-medium transition-all duration-300 shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2"
                            >
                                View Work
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="/resume.pdf"
                                className="px-6 sm:px-8 py-3 border border-slate-600 hover:border-sky-400 text-slate-300 hover:text-sky-400 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2"
                            >
                                Download CV
                                <Download className="w-4 h-4" />
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative order-1 lg:order-2 mb-8 lg:mb-0"
                    >
                        <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 mx-auto">
                            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500 to-indigo-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                            <div className="absolute inset-2 sm:inset-3 lg:inset-4 bg-slate-900 rounded-full border border-slate-700/50 flex items-center justify-center overflow-hidden">
                                <img src="/dippi.jpg" alt="Dipika Rajput" className="w-full h-full object-cover" />
                            </div>

                            {/* Floating badges - responsive */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 bg-slate-800 p-2 sm:p-4 rounded-xl shadow-xl border border-slate-700 backdrop-blur-sm"
                            >
                                <span className="text-sky-400 font-bold text-lg sm:text-xl">5+</span>
                                <span className="text-slate-400 text-xs sm:text-sm block">Projects</span>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute bottom-4 -left-4 sm:bottom-8 sm:-left-8 bg-slate-800 p-2 sm:p-4 rounded-xl shadow-xl border border-slate-700 backdrop-blur-sm"
                            >
                                <div className="flex gap-1 sm:gap-2">
                                    <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500"></span>
                                    <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></span>
                                    <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500"></span>
                                </div>
                                <span className="text-slate-300 text-xs mt-1 sm:mt-2 block font-mono">Python Dev</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
