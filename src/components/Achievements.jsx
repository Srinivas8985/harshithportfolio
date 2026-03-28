import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Star } from 'lucide-react';
import './Achievements.css';

const StatCard = ({ title, maxStars, delay }) => {
  const [stars, setStars] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let current = 0;
      const interval = setInterval(() => {
        if (current < maxStars) {
          current += 1;
          setStars(current);
        } else {
          clearInterval(interval);
        }
      }, 150); // fast count for 4 stars
      return () => clearInterval(interval);
    }
  }, [isInView, maxStars]);

  return (
    <motion.div 
      ref={ref}
      className="stat-card glass-panel hoverable"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8, scale: 1.02, boxShadow: "0 0 25px rgba(34, 197, 94, 0.2)" }}
    >
      <motion.div 
        className="stat-icon-wrapper"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <Award size={32} className="stat-icon text-secondary" />
      </motion.div>
      <div className="stat-content">
        <h4 className="stat-title">{title}</h4>
        <div className="stat-stars">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={24} 
              className={`star ${i < stars ? 'filled' : 'empty'}`}
              fill={i < stars ? "currentColor" : "none"}
            />
          ))}
          <span className="stat-number">{stars}★</span>
        </div>
      </div>
    </motion.div>
  );
};

const Achievements = () => {
  const achievementsData = [
    { title: "HackerRank Problem Solving (Python)", stars: 4 },
    { title: "HackerRank Problem Solving (C++)", stars: 4 }
  ];

  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <motion.div 
          className="achievements-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title gradient-text">Coding Achievements</h2>
          <p className="section-subtitle">
            Demonstrated algorithmic proficiency and consistent problem-solving capabilities across multiple programming paradigms.
          </p>
        </motion.div>

        <div className="achievements-grid">
          {achievementsData.map((data, idx) => (
            <StatCard key={idx} title={data.title} maxStars={data.stars} delay={idx * 0.2} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
