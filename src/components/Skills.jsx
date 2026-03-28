import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const skillCategories = [
  {
    title: 'Languages',
    delay: 0,
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C++']
  },
  {
    title: 'Frameworks',
    delay: 0.2,
    skills: ['React', 'Node.js', 'Express', 'Tailwind CSS']
  },
  {
    title: 'Tools & DBs',
    delay: 0.4,
    skills: ['MySQL', 'MongoDB', 'Git', 'Docker']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        
        <motion.div 
          className="skills-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="section-title gradient-text">Technical Arsenal</h2>
          <p className="section-subtitle">
            A structured breakdown of my core competencies.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              className="skill-card glass-panel"
              // Base entry animation followed by infinite floating
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: category.delay * 0.5, ease: "easeOut" }}
            >
              {/* Infinite gentle oscillation applied to inner content wrapper to avoid conflict with whileInView y transform */}
              <motion.div
                className="skill-card-inner"
                animate={{ y: [-5, 5] }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: category.delay }}
              >
                <h3 className="category-title gradient-text-primary">{category.title}</h3>
                
                <div className="pill-container">
                  {category.skills.map((skill, sIdx) => (
                    <motion.div 
                      key={sIdx}
                      className="skill-pill"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Skills;
