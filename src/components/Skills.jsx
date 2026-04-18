import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Wrench, Bot } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const skillIcons = {
    'HTML':             '🌐',
    'CSS':              '🎨',
    'JavaScript':       '⚡',
    'React':            '⚛️',
    'Bootstrap':        '🅱️',
    'Tailwind CSS':     '💨',
    'Python':           '🐍',
    'Django':           '🟢',
    'Django REST APIs': '🔗',
    'Java':             '☕',
    'MySQL':            '🗄️',
    'SQLite3':          '💾',
    'PostgreSQL':       '🐘',
    'VS Code':          '💻',
    'Git':              '🔀',
    'GitHub':           '🐙',
    'Jira':             '📋',
    'ChatGPT':          '🤖',
    'GitHub Copilot':   '🤖',
    'Amazon Q':         '☁️',
    'Gemini':           '✨',
    'Miro':             '🗂️',
    'Codex':            '🧠',
};

const categoryConfig = {
    Frontend:   { icon: Layout },
    Backend:    { icon: Server },
    Database:   { icon: Database },
    Tools:      { icon: Wrench },
    'AI Tools': { icon: Bot },
};

const Skills = () => {
    const { skills } = portfolioData;
    const categories = [...new Set(skills.map(s => s.category))];

    return (
        <section id="skills" className="py-16 bg-slate-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-50 rounded-full blur-[100px] opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[80px] opacity-50 pointer-events-none" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-sky-50 text-sky-600 text-sm font-semibold rounded-full border border-sky-100 mb-3">
                        <Code2 className="w-3.5 h-3.5" /> What I Know
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                        My <span className="text-gradient">Skills</span>
                    </h2>
                    <p className="text-slate-500 text-sm max-w-md mx-auto mt-2">
                        Technologies and tools I use to bring ideas to life.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {categories.map((category, index) => {
                        const cfg = categoryConfig[category] || categoryConfig.Tools;
                        return (
                            <motion.div key={category}
                                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }}
                                whileHover={{ y: -6 }}
                                className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-[0_8px_30px_rgb(14,165,233,0.15)] hover:border-sky-200 transition-all duration-300"
                            >
                                <div className="h-1 w-full bg-gradient-to-r from-sky-400 to-blue-500" />
                                <div className="p-5">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-9 h-9 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                                            <cfg.icon className="w-4 h-4 text-white" />
                                        </div>
                                        <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider">{category}</h3>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {skills.filter(s => s.category === category).map((skill, i) => (
                                            <motion.span key={skill.name}
                                                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold rounded-xl bg-sky-50 border border-sky-100 text-sky-700 hover:bg-sky-500 hover:text-white hover:border-sky-500 cursor-default transition-all duration-200"
                                            >
                                                <span className="text-sm">{skillIcons[skill.name]}</span>
                                                {skill.name}
                                            </motion.span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Skills;
