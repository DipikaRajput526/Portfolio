import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Education = () => {
    const { education } = portfolioData;

    return (
        <section id="education" className="py-16 sm:py-20 bg-slate-900 border-b border-slate-800">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                        My <span className="text-sky-400">Education</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
                        My academic journey and qualifications.
                    </p>
                </motion.div>

                <div className="space-y-6 sm:space-y-8">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-slate-800 p-4 sm:p-6 lg:p-8 rounded-2xl border border-slate-700 hover:border-sky-500/30 transition-all shadow-lg"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="p-2 sm:p-3 bg-slate-700/50 rounded-lg flex-shrink-0">
                                        <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-sky-400" />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="text-lg sm:text-xl font-bold text-white">{edu.institution}</h3>
                                        <p className="text-sky-300 font-medium text-base sm:text-lg">{edu.degree}</p>
                                        <p className="text-slate-400 mt-1 sm:mt-2 text-sm sm:text-base">{edu.grade}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-slate-400 bg-slate-900/50 px-3 sm:px-4 py-2 rounded-full self-start md:self-center border border-slate-700 flex-shrink-0">
                                    <Calendar className="w-4 h-4" />
                                    <span className="text-sm">{edu.year}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
