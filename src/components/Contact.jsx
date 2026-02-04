import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Contact = () => {
    const { email, linkedin, github } = portfolioData.personalInfo;

    return (
        <section id="contact" className="py-16 sm:py-20 bg-slate-900 border-t border-slate-800 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12"
                >
                    <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">
                            Get in <span className="text-sky-400">Touch</span>
                        </h2>
                        <p className="text-slate-400 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                            I'm currently open to new opportunities and collaborations.
                            Whether you have a question or just want to say hi, feel free to reach out!
                        </p>

                        <div className="space-y-4 sm:space-y-6">
                            <a href={`mailto:${email}`} className="flex items-center gap-3 sm:gap-4 text-slate-300 hover:text-sky-400 transition-colors group">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-sky-500/10 transition-colors flex-shrink-0">
                                    <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-sky-400" />
                                </div>
                                <span className="text-base sm:text-lg break-all">{email}</span>
                            </a>

                            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 sm:gap-4 text-slate-300 hover:text-sky-400 transition-colors group">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-sky-500/10 transition-colors flex-shrink-0">
                                    <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-sky-400" />
                                </div>
                                <span className="text-base sm:text-lg">LinkedIn Profile</span>
                            </a>

                            <a href={github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 sm:gap-4 text-slate-300 hover:text-sky-400 transition-colors group">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-sky-500/10 transition-colors flex-shrink-0">
                                    <Github className="w-5 h-5 sm:w-6 sm:h-6 text-sky-400" />
                                </div>
                                <span className="text-base sm:text-lg">GitHub Profile</span>
                            </a>
                        </div>
                    </div>

                    <div className="bg-slate-800 p-4 sm:p-6 lg:p-8 rounded-2xl border border-slate-700 shadow-xl">
                        <form className="space-y-4 sm:space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-sky-500 text-white placeholder-slate-500 transition-colors text-sm sm:text-base"
                                    placeholder="Your Name"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-sky-500 text-white placeholder-slate-500 transition-colors text-sm sm:text-base"
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                                <textarea
                                    id="message"
                                    rows="4"
                                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-sky-500 text-white placeholder-slate-500 transition-colors resize-none text-sm sm:text-base"
                                    placeholder="Your message..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 sm:py-4 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-sky-500/25 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-sm sm:text-base"
                            >
                                Send Message
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
