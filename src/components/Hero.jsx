import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Download, ExternalLink, Mail } from 'lucide-react';
import profileImg from '../assets/profile.png';
import './Hero.css';

const GithubIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.18-.33 6.5-1.5 6.5-7.17 0-1.65-.5-3-1.4-4.04.15-.37.7-1.92-.15-3.98 0 0-1.2-.38-3.9 1.45a13.4 13.4 0 0 0-7 0c-2.7-1.83-3.9-1.45-3.9-1.45-.85 2.06-.3 3.61-.15 3.98-1 .99-1.5 2.39-1.5 4.04 0 5.67 3.32 6.84 6.5 7.17A4.7 4.7 0 0 0 2 18v4"></path>
  </svg>
);

// High-speed precision typing hook
const useTypewriter = (words) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const timeout2 = setTimeout(() => setBlink((prev) => !prev), 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  useEffect(() => {
    if (index >= words.length) setIndex(0);

    const isFullWord = subIndex === words[index].length;
    const isEraseDone = subIndex === 0 && reverse;

    if (isFullWord && !reverse) {
      setTimeout(() => setReverse(true), 1500); 
      return;
    }

    if (isEraseDone) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 20 : 40); // 40ms type, 20ms delete

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return `${words[index].substring(0, subIndex)}${blink ? '|' : ' '}`;
};

const ProfileImage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="profile-image-container circular">
      {!isLoaded && (
        <div className="profile-skeleton circleshape">
          <div className="scan-line-circle" />
          <div className="shimmer-effect" />
        </div>
      )}
      <motion.img 
        src={profileImg} 
        alt="Harshit Kumar" 
        className="profile-img circular"
        initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px) grayscale(100%)' }}
        animate={isLoaded ? { 
          opacity: 1, 
          scale: 1, 
          filter: 'blur(0px) grayscale(0%)',
          transition: { duration: 1, ease: "easeOut" }
        } : {}}
        onLoad={() => setIsLoaded(true)}
      />
      {isLoaded && <div className="profile-overlay-glow circular" />}
    </div>
  );
};

const ProfileCard = () => {
  const containerRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);
  
  // Subtle parallax
  const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    x.set(e.clientX / rect.width - 0.5);
    y.set(e.clientY / rect.height - 0.5);
  };

  return (
    <motion.div 
      className="profile-orb-wrapper"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, perspective: 1000 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [-15, 15] }} 
      transition={{ 
        opacity: { duration: 0.8, ease: "easeOut", delay: 1.2 }, 
        scale: { duration: 0.8, ease: "easeOut", delay: 1.2 },
        y: { repeat: Infinity, repeatType: "reverse", duration: 5, ease: "easeInOut" }
      }}
    >
      <div className="profile-circle-container">
        {/* Animated Border Layers */}
        <div className="circle-border-outer" />
        <div className="circle-border-inner" />
        
        <motion.div 
          className="glass-profile-card circle-shape"
          animate={{ 
            boxShadow: isHovered 
              ? "0 0 60px rgba(99, 102, 241, 0.5)" 
              : "0 0 30px rgba(99, 102, 241, 0.2)" 
          }}
        >
          <ProfileImage />
          
          <motion.div className="floating-tag tag-react" animate={{ y: [-8, 8], rotate: [-2, 2] }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 5, ease: "easeInOut" }}>React</motion.div>
          <motion.div className="floating-tag tag-node" animate={{ y: [-8, 8], rotate: [3, -1] }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 4, ease: "easeInOut" }}>Node</motion.div>
          <motion.div className="floating-tag tag-js" animate={{ y: [-8, 8], rotate: [-4, 4] }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 6, ease: "easeInOut" }}>JS</motion.div>
          <motion.div className="floating-tag tag-db" animate={{ y: [-8, 8], rotate: [5, -3] }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 4.5, ease: "easeInOut" }}>DB</motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Hero = () => {
  const typingText = useTypewriter([
    "Full Stack Developer",
    "Creative Developer",
    "UI Engineer",
    "Problem Solver"
  ]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1], // Custom cubic-bezier for premium feel
      },
    },
  };

  return (
    <section id="home" className="section hero-section">
      <div className="container hero-container">
        
        {/* Left Text content */}
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h2 className="hero-greeting" variants={itemVariants}>Hi, I'm</motion.h2>
          
          <motion.h1 className="hero-name gradient-text-primary neon-text" variants={itemVariants}>
            Ramadevu Harshit Kumar
          </motion.h1>
          
          <motion.h3 className="hero-role" variants={itemVariants}>
            <span className="typing-text">{typingText}</span>
          </motion.h3>
          
          <motion.p className="hero-desc" variants={itemVariants}>
            Passionate about solving real-world challenges, engineering scalable backend architectures, 
            and delivering highly interactive, premium user interfaces. Driven by curiosity and 
            relentless improvement.
          </motion.p>
          
          <motion.div className="hero-button-grid" variants={itemVariants}>
            <motion.a href="#projects" className="hero-btn btn-primary premium-hover" whileTap={{ scale: 0.97 }}>
              <ExternalLink size={18} /> View Projects
            </motion.a>
            <motion.a href="/cv.pdf" download className="hero-btn btn-glass premium-hover" whileTap={{ scale: 0.97 }}>
              <Download size={18} /> Download Resume
            </motion.a>
            <motion.a href="#contact" className="hero-btn btn-glass premium-hover" whileTap={{ scale: 0.97 }}>
              <Mail size={18} /> Contact Me
            </motion.a>
            <motion.a href="https://github.com/harshit200615" target="_blank" rel="noopener noreferrer" className="hero-btn btn-glass premium-hover" whileTap={{ scale: 0.97 }}>
              <GithubIcon size={18} /> GitHub
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right 40% Profile Float Array */}
        <div className="hero-visual">
          <ProfileCard />
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
