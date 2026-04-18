import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Footer = () => {
    const { email, linkedin, github } = portfolioData.personalInfo;

    const socials = [
        { href: github,            icon: Github,   label: 'GitHub' },
        { href: linkedin,          icon: Linkedin, label: 'LinkedIn' },
        { href: `mailto:${email}`, icon: Mail,     label: 'Email' },
    ];

    const links = [
        { href: '#home',       label: 'Home' },
        { href: '#about',      label: 'About' },
        { href: '#skills',     label: 'Skills' },
        { href: '#projects',   label: 'Projects' },
        { href: '#experience', label: 'Experience' },
        { href: '#contact',    label: 'Contact' },
    ];

    return (
        <footer className="bg-darknav text-slate-400">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 border-b border-white/10 pb-8 mb-6">

                    {/* Col 1 — Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
                                <span className="text-white font-black text-xs">DR</span>
                            </div>
                            <span className="text-white font-black text-lg">Dipika <span className="text-gradient">Rajput</span></span>
                        </div>
                        <p className="text-sm leading-relaxed text-slate-400">
                            A passionate Full Stack Developer focused on building elegant, high-performance web experiences.
                        </p>
                        <div className="flex gap-2">
                            {socials.map(({ href, icon: Icon, label }) => (
                                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                                    className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-gradient-to-br hover:from-sky-400 hover:to-blue-500 text-slate-400 hover:text-white rounded-xl transition-all duration-300"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2 — Quick Links */}
                    <div className="sm:text-center">
                        <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
                        <ul className="space-y-2.5">
                            {links.map(({ href, label }) => (
                                <li key={label}>
                                    <a href={href} className="text-sm text-slate-400 hover:text-sky-400 transition-colors duration-200">
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3 — Contact */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2.5 text-sm">
                                <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
                                <span className="truncate">{email}</span>
                            </li>
                            <li className="flex items-center gap-2.5 text-sm">
                                <Linkedin className="w-4 h-4 text-sky-400 flex-shrink-0" />
                                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors duration-200">dipika-rajput526</a>
                            </li>
                            <li className="flex items-center gap-2.5 text-sm">
                                <Github className="w-4 h-4 text-sky-400 flex-shrink-0" />
                                <a href={github} target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors duration-200">DipikaRajput526</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
                    <p>© {new Date().getFullYear()} Dipika Rajput. All rights reserved.</p>
                    <p>Built with <span className="text-red-400">❤️</span> by <span className="text-sky-400 font-semibold">Dipika Rajput</span></p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
