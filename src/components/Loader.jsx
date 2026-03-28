import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const duration = 2400; // Total duration in ms
    const interval = 20; // 20ms steps
    const increment = 100 / (duration / interval);
    
    const timer = setInterval(() => {
      setPercent(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return Math.min(prev + increment, 100);
      });
    }, interval);

    const completeTimer = setTimeout(() => {
      if (onComplete) onComplete();
    }, duration + 400);

    return () => {
      clearInterval(timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const name = "HARSHIT KUMAR";

  return (
    <motion.div 
      className="loader-container"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        backgroundColor: "rgba(5, 5, 5, 0)",
        backdropFilter: "blur(0px)",
        transition: { duration: 0.8, ease: "easeInOut" }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#050505',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;600;900&display=swap');
          
          .loader-content {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .name-container {
            font-family: 'Outfit', sans-serif;
            display: flex;
            gap: 0.5rem;
            margin-bottom: 2rem;
          }

          .letter {
            font-size: clamp(2rem, 8vw, 5rem);
            font-weight: 900;
            color: transparent;
            -webkit-text-stroke: 1px rgba(255, 255, 255, 0.2);
            position: relative;
          }

          .letter-fill {
            position: absolute;
            top: 0;
            left: 0;
            color: white;
            -webkit-text-stroke: 0px transparent;
            height: 100%;
            overflow: hidden;
            display: block;
            width: 0%;
          }

          .loader-bg-glow {
            position: absolute;
            width: 600px;
            height: 600px;
            background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
            border-radius: 50%;
            filter: blur(50px);
            pointer-events: none;
          }

          .percent-text {
            font-family: 'Outfit', sans-serif;
            font-weight: 300;
            font-size: 1.2rem;
            color: #94a3b8;
            letter-spacing: 0.5rem;
            margin-top: 1rem;
          }

          .progress-bar {
            width: 250px;
            height: 2px;
            background: rgba(255, 255, 255, 0.05);
            position: relative;
            border-radius: 4px;
            overflow: hidden;
          }

          .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #6366f1, #8b5cf6, #10b981);
            position: absolute;
            left: 0;
            top: 0;
          }
        `}
      </style>

      <motion.div 
        className="loader-bg-glow"
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="loader-content">
        <div className="name-container">
          {name.split("").map((char, index) => (
            <div key={index} className="letter">
              {char}
              <motion.span 
                className="letter-fill"
                animate={{ width: percent > (index / name.length) * 100 ? "100%" : "0%" }}
                transition={{ duration: 0.3 }}
              >
                {char}
              </motion.span>
            </div>
          ))}
        </div>

        <div className="progress-bar">
          <motion.div 
            className="progress-fill"
            style={{ width: `${percent}%` }}
          />
        </div>

        <motion.div 
          className="percent-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {Math.round(percent)}%
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Loader;
