import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Layers, Users, Lock } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Projects = () => {
    const { projects } = portfolioData;

    return (
        <section id="projects" className="py-16 bg-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-50 rounded-full blur-[100px] opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[80px] opacity-50 pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-sky-50 text-sky-600 text-sm font-semibold rounded-full border border-sky-100 mb-3">
                        <Layers className="w-3.5 h-3.5" /> What I've Built
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                    <p className="text-slate-500 text-sm max-w-md mx-auto mt-2">
                        A selection of projects showcasing my skills and journey in software development.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            whileHover={{ y: -6 }}
                            className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-[0_8px_30px_rgb(14,165,233,0.2)] hover:border-sky-200 transition-all duration-300 flex flex-col overflow-hidden"
                        >
                            <div className="h-1 w-full bg-gradient-to-r from-sky-400 to-blue-500" />

                            {project.image && (
                                <div className="overflow-hidden h-40">
                                    <img src={project.image} alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            )}

                            <div className="p-5 flex flex-col flex-1">
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                                        <span className="text-white font-black text-sm">{project.title.charAt(0)}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-black text-slate-800 leading-tight">{project.title}</h3>
                                        <p className="text-xs text-slate-400 font-medium mt-0.5">{project.subtitle}</p>
                                    </div>
                                    {project.team && (
                                        <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full bg-sky-50 text-sky-600 border border-sky-100 flex-shrink-0">
                                            <Users className="w-3 h-3" /> Team
                                        </span>
                                    )}
                                </div>

                                <p className="text-slate-500 text-sm leading-relaxed mb-3 flex-1">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5 mb-4">
                                    {project.techStack.map(tech => (
                                        <span key={tech} className="text-xs font-semibold px-2 py-0.5 bg-slate-50 text-slate-500 border border-slate-100 rounded-lg">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="pt-4 border-t border-slate-100">
                                    {(project.github || project.demo) ? (
                                        <div className="flex gap-2">
                                            {project.github && (
                                                <a href={project.github} target="_blank" rel="noopener noreferrer"
                                                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-800 text-slate-600 hover:text-white text-xs font-bold border border-slate-100 hover:border-slate-800 transition-all duration-300"
                                                >
                                                    <Github className="w-3.5 h-3.5" /> GitHub
                                                </a>
                                            )}
                                            {project.demo && (
                                                <a href={project.demo} target="_blank" rel="noopener noreferrer"
                                                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 text-white text-xs font-bold hover:opacity-90 transition-all duration-300"
                                                >
                                                    <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                                                </a>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-center gap-2 py-2 rounded-xl bg-slate-50 border border-slate-100">
                                            <Lock className="w-3.5 h-3.5 text-slate-300" />
                                            <span className="text-xs text-slate-300 font-semibold">Private Repository</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
