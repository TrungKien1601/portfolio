import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('trungkien_theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('trungkien_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-layout">
      {/* Navigation Header */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        {/* Hero Section with Interactive Terminal */}
        <Hero />

        {/* Quick Highlights / Stats Bar */}
        <StatsBar />

        {/* About Me, Pillars, Education & Certifications */}
        <About />

        {/* Skills & Tech Stack Matrix */}
        <Skills />

        {/* Enterprise Experience Timeline */}
        <Experience />

        {/* Featured Projects & Case Studies */}
        <Projects />

        {/* Direct Contact & Quick Message Form */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
