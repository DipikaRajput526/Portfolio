import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-950 py-6 sm:py-8 text-center text-slate-400 text-xs sm:text-sm px-4">
            <p>Dipika Rajput | &copy; {new Date().getFullYear()} All rights reserved.</p>
        </footer>
    );
};

export default Footer;
