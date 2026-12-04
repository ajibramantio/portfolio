import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[60] rounded bg-accent px-4 py-2 font-semibold text-canvas focus:not-sr-only"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex="-1" className="focus:outline-none">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
