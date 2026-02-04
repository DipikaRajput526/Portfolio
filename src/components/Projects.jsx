import React from 'react';
import { motion } from 'framer-motion';
import { Github, Code } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Projects = () => {
    const { projects } = portfolioData;

    return (
        <section id="projects" className="py-16 sm:py-20 lg:py-24 bg-slate-900 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 sm:mb-16"
                >
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                        Featured <span className="text-sky-400">Projects</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
                        Here are some of the projects I've worked on, showcasing my journey in software development.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-sky-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/10 flex flex-col"
                        >
                            <div className="h-40 sm:h-48 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center relative overflow-hidden group-hover:bg-slate-700 transition-colors">
                                {/* Placeholder for project image */}
                                {/* Placeholder for project image */}
                                <Code className="w-12 h-12 sm:w-16 sm:h-16 text-slate-600 group-hover:text-sky-400 transition-colors duration-300" />

                                {/* GitHub link */}
                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-slate-800 rounded-full hover:bg-white hover:text-slate-900 text-white transition-all transform hover:scale-110"
                                        title="View Code"
                                    >
                                        <Github className="w-5 h-5" />
                                    </a>
                                </div>


                            </div>

                            <div className="p-4 sm:p-6 flex-1 flex flex-col">
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-400 text-xs sm:text-sm mb-3 sm:mb-4 flex-1">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto">
                                    {project.techStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs font-medium px-2 sm:px-2.5 py-1 bg-slate-700/50 text-sky-300 rounded-md border border-slate-600/50"
                                        >
                                            {tech}
                                        </span>
                                    ))}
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
