import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Skills = () => {
    const { skills } = portfolioData;

    // Group skills by category if needed, for now flat list with categories displayed
    // Let's group them for better display
    const categories = [...new Set(skills.map(skill => skill.category))];

    return (
        <section id="skills" className="py-16 sm:py-20 bg-slate-800 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                        My <span className="text-sky-400">Skills</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
                        A snapshot of the technologies and tools I work with to bring ideas to life.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-slate-900/50 p-4 sm:p-6 rounded-xl border border-slate-700/50 hover:border-sky-500/30 transition-colors"
                        >
                            <h3 className="text-lg sm:text-xl font-semibold text-sky-400 mb-3 sm:mb-4 border-b border-slate-700 pb-2">
                                {category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {skills.filter(s => s.category === category).map((skill) => (
                                    <span
                                        key={skill.name}
                                        className="px-2 sm:px-3 py-1 bg-slate-800 text-slate-300 text-xs sm:text-sm rounded-full border border-slate-700 hover:text-white hover:border-sky-500/50 transition-all cursor-default"
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
