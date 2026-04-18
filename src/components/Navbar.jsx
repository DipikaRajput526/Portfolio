import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const sections = ['home', 'about', 'experience', 'education', 'skills', 'projects', 'contact'];
        const observers = sections.map(id => {
            const el = document.getElementById(id);
            if (!el) return null;
            const observer = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
                { threshold: 0.4 }
            );
            observer.observe(el);
            return observer;
        });
        return () => observers.forEach(o => o?.disconnect());
    }, []);

    const navLinks = [
        { name: 'Home',       href: '#home' },
        { name: 'About',      href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Education',  href: '#education' },
        { name: 'Skills',     href: '#skills' },
        { name: 'Projects',   href: '#projects' },
        { name: 'Contact',    href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'glass shadow-lg shadow-sky-100/50 py-3' : 'bg-transparent py-5'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-24">
                <div className="flex justify-between items-center w-full">
                    {/* Logo */}
                    <a href="#home" className="flex items-center gap-2.5 group w-1/4">
                        <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-sky-300/40 group-hover:shadow-sky-400/60 transition-shadow">
                            <span className="text-white font-black text-sm">DR</span>
                        </div>
                        <span className="text-lg font-bold text-slate-800">
                            Dipika <span className="text-gradient">Rajput</span>
                        </span>
                    </a>

                    {/* Desktop Links */}
                    <div className="hidden md:flex flex-1 justify-center items-center gap-1 px-6 py-2 glass rounded-full shadow-sm">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href.replace('#', '');
                            return (
                                <a key={link.name} href={link.href}
                                    className={`relative px-3 py-1.5 text-sm font-semibold transition-all duration-200 rounded-full flex items-center gap-1.5
                                        ${isActive ? 'text-sky-500' : 'text-slate-600 hover:text-sky-500'}`}
                                >
                                    {isActive && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse flex-shrink-0" />
                                    )}
                                    {link.name}
                                </a>
                            );
                        })}
                    </div>

                    {/* Resume Button */}
                    <div className="hidden md:flex justify-end w-1/4">
                        <a href="/Dipika_Rajput_Resume.pdf" download="Dipika_Rajput_Resume.pdf"
                            className="px-6 py-2.5 bg-darknav hover:bg-slate-800 text-white text-sm font-bold rounded-xl transition-all duration-300 shadow-lg shadow-slate-900/20 hover:-translate-y-0.5"
                        >
                            Resume
                        </a>
                    </div>

                    {/* Mobile toggle */}
                    <button onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-slate-600 hover:text-sky-500 hover:bg-sky-50 rounded-xl transition-colors"
                    >
                        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden glass border-t border-white/60 shadow-xl">
                    <div className="px-4 py-4 space-y-1">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href.replace('#', '');
                            return (
                                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}
                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors
                                        ${isActive ? 'text-sky-500 bg-sky-50' : 'text-slate-600 hover:text-sky-500 hover:bg-sky-50'}`}
                                >
                                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />}
                                    {link.name}
                                </a>
                            );
                        })}
                        <a href="/Dipika_Rajput_Resume.pdf" download="Dipika_Rajput_Resume.pdf"
                            className="block px-4 py-2.5 bg-gradient-to-r from-sky-400 to-blue-500 text-white rounded-xl text-sm font-semibold text-center mt-2"
                        >
                            Resume
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
