import React, { useState } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';

import './App.css';

function App() {
  const { scrollYProgress } = useScroll();
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="app-container">
      <AnimatePresence>
        {isLoading && (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Scroll Progress Bar at the top */}
          <motion.div
            className="scroll-progress-bar"
            style={{ scaleX: scrollYProgress }}
          />
          {/* Layer 2: Interactive TSParticles */}
          <ParticlesBackground />
          
          <CustomCursor />
          <Navbar />
          
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Achievements />
            <Education />
            <Certificates />
            <Contact />
          </main>
          
          <Footer />
        </motion.div>
      )}
    </div>
  );
}

export default App;
