import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Github, 
    ExternalLink, 
    Layers, 
    Users, 
    Lock, 
    ShieldCheck, 
    Car, 
    User, 
    ShoppingBag, 
    Gamepad2, 
    Activity,
    Star,
    X as CloseIcon,
    Play
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import TicTacToe from './TicTacToe';

const iconMap = {
    ShieldCheck: ShieldCheck,
    Car: Car,
    User: User,
    ShoppingBag: ShoppingBag,
    Gamepad2: Gamepad2,
    Activity: Activity
};

const Projects = () => {
    const { projects } = portfolioData;
    const [activeGame, setActiveGame] = useState(false);

    return (
        <section id="projects" className="py-20 bg-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-50 rounded-full blur-[100px] opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[80px] opacity-50 pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-sky-50 text-sky-600 text-sm font-semibold rounded-full border border-sky-100 mb-3">
                        <Layers className="w-3.5 h-3.5" /> What I've Built
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                    <p className="text-slate-500 text-base max-w-md mx-auto mt-3">
                        A selection of projects showcasing my skills and journey in software development.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => {
                        const IconComponent = iconMap[project.icon] || Layers;
                        const isFeatured = index < 2;
                        const isTicTacToe = project.title.toLowerCase().includes('tic-tac-toe');

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                whileHover={{ y: -8 }}
                                className={`group bg-white rounded-2xl border ${isFeatured ? 'border-sky-100 shadow-[0_10px_40px_-15px_rgba(14,165,233,0.1)]' : 'border-slate-100 shadow-sm'} hover:shadow-[0_20px_50px_-12px_rgba(14,165,233,0.2)] hover:border-sky-200 transition-all duration-500 flex flex-col overflow-hidden relative`}
                            >
                                <div className={`h-1.5 w-full ${isFeatured ? 'bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-600' : 'bg-gradient-to-r from-slate-200 to-slate-300 group-hover:from-sky-400 group-hover:to-blue-500'}`} />

                                {isFeatured && (
                                    <div className="absolute top-4 right-4 z-20">
                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-400 text-white text-[10px] font-black rounded-full shadow-sm">
                                            <Star className="w-3 h-3 fill-current" /> FEATURED
                                        </span>
                                    </div>
                                )}

                                {project.image && (
                                    <div className="overflow-hidden h-44 relative">
                                        <img src={project.image} alt={project.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>
                                )}

                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-start gap-4 mb-5">
                                        <div className={`w-12 h-12 ${isFeatured ? 'bg-gradient-to-br from-sky-400 to-blue-600' : 'bg-slate-50 group-hover:bg-gradient-to-br group-hover:from-sky-400 group-hover:to-blue-600'} rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0 group-hover:-rotate-6 transition-all duration-300`}>
                                            <IconComponent className={`w-6 h-6 ${isFeatured ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="text-base font-black text-slate-800 leading-tight truncate px-0">{project.title}</h3>
                                            </div>
                                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{project.subtitle}</p>
                                        </div>
                                    </div>

                                    <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.techStack.map(tech => (
                                            <span key={tech} className="text-[10px] font-bold px-2.5 py-1 bg-slate-50 text-slate-500 border border-slate-100 rounded-lg group-hover:bg-sky-50 group-hover:text-sky-600 group-hover:border-sky-100 transition-colors duration-300">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="pt-5 border-t border-slate-50 flex items-center justify-between">
                                        {project.team && (
                                            <span className="inline-flex items-center gap-1 text-[10px] font-black text-slate-400 bg-slate-50 px-2 py-1 rounded-md text-[9px]">
                                                <Users className="w-2.5 h-2.5" /> TEAM PROJECT
                                            </span>
                                        )}
                                        <div className="flex gap-2 ml-auto">
                                            {isTicTacToe && (
                                                <button 
                                                    onClick={() => setActiveGame(true)}
                                                    className="px-4 h-10 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 text-white text-xs font-black shadow-lg shadow-sky-200/50 hover:shadow-sky-300/60 hover:-translate-y-0.5 transition-all duration-300"
                                                >
                                                    <Play className="w-4 h-4 fill-current" /> Play Now
                                                </button>
                                            )}
                                            {project.github && (
                                                <a href={project.github} target="_blank" rel="noopener noreferrer"
                                                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-100 hover:border-slate-900 transition-all duration-300"
                                                    title="View Code"
                                                >
                                                    <Github className="w-5 h-5" />
                                                </a>
                                            )}
                                            {project.demo && !isTicTacToe && (
                                                <a href={project.demo} target="_blank" rel="noopener noreferrer"
                                                    className="px-4 h-10 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 text-white text-xs font-black shadow-lg shadow-sky-200/50 hover:shadow-sky-300/60 hover:-translate-y-0.5 transition-all duration-300"
                                                >
                                                    Live Demo <ExternalLink className="w-4 h-4" />
                                                </a>
                                            )}
                                            {!project.github && (!project.demo || (isTicTacToe && !project.demo)) && !isTicTacToe && (
                                                <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100">
                                                    <Lock className="w-4 h-4 text-slate-300" />
                                                    <span className="text-[10px] text-slate-400 font-bold">PRIVATE</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Game Modal */}
            <AnimatePresence>
                {activeGame && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative w-full max-w-lg"
                        >
                            <button
                                onClick={() => setActiveGame(false)}
                                className="absolute -top-12 right-0 p-2 text-white hover:text-sky-400 transition-colors"
                            >
                                <CloseIcon className="w-8 h-8" />
                            </button>
                            <TicTacToe onClose={() => setActiveGame(false)} />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};


export default Projects;
