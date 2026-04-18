import React from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, GraduationCap, Briefcase, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const floatingStats = [
    { label: 'Projects Built', value: '5+',  emoji: '🚀', color: 'bg-sky-50 text-sky-500',    pos: 'top-[30%] left-[calc(50%-400px)]',  anim: { y: [0, -10, 0] }, dur: 4,   delay: 0 },
    { label: 'Skills',         value: '17+', emoji: '⚡', color: 'bg-blue-50 text-blue-500',   pos: 'top-[54%] right-[calc(50%-400px)]', anim: { y: [0, -14, 0] }, dur: 4.5, delay: 0.5 },
    { label: 'Years Learning', value: '2+',  emoji: '📚', color: 'bg-sky-50 text-sky-500',    pos: 'bottom-[8%] left-[calc(50%-400px)]',anim: { y: [0, -12, 0] }, dur: 4.8, delay: 1 },
];

const About = () => {
    const { bio, location } = portfolioData.personalInfo;

    const highlights = [
        { icon: User,          label: 'Name',     value: 'Dipika Rajput' },
        { icon: MapPin,        label: 'Location', value: location },
        { icon: GraduationCap, label: 'Degree',   value: 'BCA (Pursuing)' },
        { icon: Briefcase,     label: 'Status',   value: 'Open to Opportunities' },
    ];

    return (
        <section id="about" className="py-24 bg-white relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-50 rounded-full blur-[100px] opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[80px] opacity-50 pointer-events-none" />

            {floatingStats.map(({ label, value, emoji, color, pos, anim, dur, delay }) => (
                <motion.div
                    key={label}
                    animate={anim}
                    transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
                    className={`hidden lg:flex absolute ${pos} glass px-3 py-1.5 rounded-full shadow-md items-center gap-2 z-10`}
                >
                    <div className={`w-6 h-6 ${color} rounded-full flex items-center justify-center text-xs`}>{emoji}</div>
                    <span className="text-xs font-bold text-slate-600">{value} {label}</span>
                </motion.div>
            ))}

            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-sky-50 text-sky-600 text-sm font-semibold rounded-full border border-sky-100 mb-3">
                        <Sparkles className="w-3.5 h-3.5" /> Who I Am
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                        About <span className="text-gradient">Me</span>
                    </h2>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                    <div className="relative mb-8">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-sky-400 to-blue-500 rounded-full" />
                        <p className="text-slate-600 text-base leading-relaxed pl-5 font-medium">
                            {bio}
                        </p>
                    </div>

                    <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {highlights.map(({ icon: Icon, label, value }) => value && (
                            <div key={label} className="group flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-[0_8px_30px_rgb(14,165,233,0.15)] hover:border-sky-200 hover:-translate-y-1 hover:bg-sky-50/30 transition-all duration-300 cursor-default">
                                <div className="w-9 h-9 bg-sky-50 group-hover:bg-sky-100 group-hover:scale-110 rounded-xl flex items-center justify-center flex-shrink-0 text-sky-400 group-hover:text-sky-600 transition-all duration-300">
                                    <Icon className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-0.5">{label}</p>
                                    <p className="text-sm text-slate-800 font-bold">{value}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
