import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send, CheckCircle, MessageSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Contact = () => {
    const { email, linkedin, github } = portfolioData.personalInfo;
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
        const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`);
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        setSent(true);
        setTimeout(() => setSent(false), 4000);
    };

    const contacts = [
        { href: `mailto:${email}`, icon: Mail,     label: 'Email',    value: email },
        { href: linkedin,          icon: Linkedin,  label: 'LinkedIn', value: 'dipika-rajput526' },
        { href: github,            icon: Github,    label: 'GitHub',   value: 'DipikaRajput526' },
    ];

    return (
        <section id="contact" className="py-16 bg-slate-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-50 rounded-full blur-[100px] opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[80px] opacity-50 pointer-events-none" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-sky-50 text-sky-600 text-sm font-semibold rounded-full border border-sky-100 mb-3">
                        <MessageSquare className="w-3.5 h-3.5" /> Let's Connect
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                        Get in <span className="text-gradient">Touch</span>
                    </h2>
                    <p className="text-slate-500 text-sm max-w-md mx-auto mt-2">
                        I'm open to new opportunities and collaborations. Feel free to reach out!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                    {/* Left */}
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex flex-col gap-4">
                        <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-sky-100 to-blue-200 text-slate-800 shadow-lg shadow-sky-200/50 hover:shadow-xl hover:shadow-sky-200/60 hover:-translate-y-1 transition-all duration-300">
                            <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
                            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/5 rounded-full" />
                            <h3 className="text-lg font-black mb-2 relative z-10">Let's work together</h3>
                            <p className="text-slate-600 text-sm leading-relaxed relative z-10">
                                Whether you have a project in mind, an opportunity to share, or just want to say hello — my inbox is always open.
                            </p>
                        </div>

                        {contacts.map(({ href, icon: Icon, label, value }) => (
                            <a key={label} href={href}
                                target={label !== 'Email' ? '_blank' : undefined}
                                rel="noopener noreferrer"
                                className="group flex items-center gap-3 p-4 bg-white border border-slate-100 hover:border-sky-200 hover:shadow-[0_8px_30px_rgb(14,165,233,0.15)] hover:-translate-y-0.5 rounded-2xl transition-all duration-300"
                            >
                                <div className="w-9 h-9 bg-gradient-to-br from-sky-200 to-blue-300 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                    <Icon className="w-4 h-4 text-sky-700" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">{label}</p>
                                    <p className="text-sm text-slate-700 font-bold truncate">{value}</p>
                                </div>
                            </a>
                        ))}
                    </motion.div>

                    {/* Right — Form */}
                    <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="">
                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4 h-full flex flex-col hover:shadow-lg hover:border-sky-200 transition-all duration-300">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-bold text-slate-600 mb-1.5">Full Name</label>
                                    <input type="text" id="name" required value={form.name} onChange={handleChange}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 text-slate-800 placeholder-slate-400 text-sm transition-all hover:border-sky-300"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-bold text-slate-600 mb-1.5">Email Address</label>
                                    <input type="email" id="email" required value={form.email} onChange={handleChange}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 text-slate-800 placeholder-slate-400 text-sm transition-all hover:border-sky-300"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-bold text-slate-600 mb-1.5">Phone Number</label>
                                <input type="tel" id="phone" value={form.phone} onChange={handleChange}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 text-slate-800 placeholder-slate-400 text-sm transition-all hover:border-sky-300"
                                    placeholder="Your Phone Number"
                                />
                            </div>

                            <div className="flex-1 flex flex-col">
                                <label htmlFor="message" className="block text-sm font-bold text-slate-600 mb-1.5">Message</label>
                                <textarea id="message" required value={form.message} onChange={handleChange}
                                    className="flex-1 w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 text-slate-800 placeholder-slate-400 text-sm transition-all resize-none hover:border-sky-300"
                                    placeholder="Tell me about your project or just say hi..."
                                />
                            </div>

                            <button type="submit"
                                className="w-full py-3 bg-gradient-to-r from-sky-200 to-blue-300 hover:from-sky-300 hover:to-blue-400 text-slate-800 font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md shadow-sky-200/50 hover:-translate-y-0.5 text-sm"
                            >
                                {sent ? (
                                    <><CheckCircle className="w-4 h-4" /> Opening Email Client...</>
                                ) : (
                                    <><Send className="w-4 h-4" /> Send Message</>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
