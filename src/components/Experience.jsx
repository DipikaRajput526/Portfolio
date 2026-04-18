import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Zap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Experience = () => {
    const { experience } = portfolioData;

    return (
        <section id="experience" className="py-16 bg-slate-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-50 rounded-full blur-[100px] opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[80px] opacity-50 pointer-events-none" />

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-sky-50 text-sky-600 text-sm font-semibold rounded-full border border-sky-100 mb-3">
                        <Zap className="w-3.5 h-3.5" /> Work History
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                        My <span className="text-gradient">Experience</span>
                    </h2>
                </motion.div>

                <div className="relative">
                    <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-gradient-to-b from-sky-400 to-blue-500 hidden sm:block rounded-full" />

                    <div className="space-y-6">
                        {experience.map((exp, index) => (
                            <motion.div key={index}
                                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative sm:pl-16"
                            >
                                <div className="absolute left-0 top-6 w-10 h-10 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl flex items-center justify-center shadow-md shadow-sky-200/50 hidden sm:flex z-10">
                                    <Briefcase className="w-4 h-4 text-white" />
                                </div>

                                <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-[0_8px_30px_rgb(14,165,233,0.15)] hover:border-sky-200 hover:-translate-y-1 transition-all duration-300">
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                                        <div>
                                            <div className="flex items-center gap-2 flex-wrap mb-1">
                                                <h3 className="text-base font-black text-slate-800">{exp.role}</h3>
                                                <span className="text-xs font-bold px-2.5 py-0.5 bg-sky-50 text-sky-600 border border-sky-100 rounded-full">
                                                    {exp.type}
                                                </span>
                                            </div>
                                            <p className="text-sm font-bold text-gradient">{exp.company}</p>
                                            <div className="flex items-center gap-1.5 text-slate-400 text-sm mt-1">
                                                <MapPin className="w-3 h-3 text-sky-400" />
                                                {exp.location}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1.5 bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-full self-start flex-shrink-0">
                                            <Calendar className="w-3 h-3 text-sky-500" />
                                            <span className="text-xs font-bold text-sky-600 whitespace-nowrap">{exp.duration}</span>
                                        </div>
                                    </div>
                                    <p className="text-slate-500 text-sm leading-relaxed border-l-2 border-sky-200 pl-3">
                                        {exp.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
