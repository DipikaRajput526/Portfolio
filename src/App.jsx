import React from 'react';
import Navbar from './components/Navbar';
import Education from './components/Education';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
    return (
        <div className="bg-slate-900 min-h-screen text-slate-200 font-sans selection:bg-sky-500/30">
            <Navbar />
            <div className="pt-20">
                <About />
            </div>
            <Education />
            <Skills />
            <Projects />
            <Contact />
            <Footer />
        </div>
    );
}

export default App;
