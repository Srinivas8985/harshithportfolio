import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Code } from 'lucide-react';
import './Education.css';

const educationData = [
  {
    type: 'degree',
    title: 'Bachelor of Technology in ECE',
    institution: 'National Institute of Technology, Raipur',
    period: '2023 - 2027',
    icon: <GraduationCap size={24} />,
    description: 'Focusing on Core Electronics alongside extensive software development, Data Structures, and Algorithms.',
    grade: 'Minor in Computer Science'
  },
  {
    type: 'schooling',
    title: 'Higher Secondary Education',
    institution: 'Tirumala Junior College, Andhra Pradesh',
    period: '2021 - 2023',
    icon: <Code size={24} />,
    description: 'Board of Intermediate Education AP.',
    grade: '98%'
  },
  {
    type: 'schooling',
    title: 'Secondary Education',
    institution: 'Sri Kakatiya E.M High School',
    period: '2019 - 2021',
    icon: <Code size={24} />,
    description: 'Board of Secondary Education AP.',
    grade: '100% (10/10)'
  }
];

const TimelineItem = ({ item, index }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      className={`timeline-item ${isEven ? 'timeline-left' : 'timeline-right'} hoverable`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="timeline-node">
        <div className="timeline-icon">{item.icon}</div>
        <div className="node-glow"></div>
      </div>
      
      <div className="timeline-content glass-panel">
        <div className="timeline-period">{item.period}</div>
        <h3 className="timeline-title">{item.title}</h3>
        <span className="timeline-institution">{item.institution}</span>
        <p className="timeline-desc">{item.description}</p>
        <div className="timeline-grade">
          <span>{item.type === 'degree' ? 'Concentration' : 'Grade'}:</span> {item.grade}
        </div>
      </div>
    </motion.div>
  );
};

const Education = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  
  // Opacity of the glowing ball tracing the line
  const tracerOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section id="education" className="section education-section" ref={containerRef}>
      <div className="container">
        <motion.div 
          className="education-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title gradient-text">Academic Journey</h2>
          <p className="section-subtitle">
            My educational background laying the foundation for complex problem solving.
          </p>
        </motion.div>

        <div className="timeline-wrapper">
          <div className="timeline-track"></div>
          
          {/* Animated line drawing down */}
          <motion.div 
            className="timeline-progress" 
            style={{ height: pathHeight }}
          />

          {/* Glowing tracer dot mapping scroll */}
          <motion.div 
            className="timeline-tracer"
            style={{ top: pathHeight, opacity: tracerOpacity }}
          />

          {educationData.map((item, index) => (
            <TimelineItem key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
