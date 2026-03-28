import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Zap, Layers, UserCircle, BookOpen } from 'lucide-react';
import './About.css';

const PhilosophyCard = ({ title, description, icon: Icon, delay }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className="card-container"
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="philosophy-card glass-panel"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <div style={{ transform: "translateZ(50px)" }} className="card-content">
          <div className="card-icon-wrapper glow-shadow">
            <Icon size={24} className="card-icon" />
          </div>
          <h4 className="card-title">{title}</h4>
          <p className="card-desc">{description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const About = () => {
  const cards = [
    {
      title: "Performance First",
      description: "Optimizing every line of code for maximum speed, minimal rendering, and seamless user experiences.",
      icon: Zap
    },
    {
      title: "Clean Architecture",
      description: "Building scalable and maintainable systems utilizing robust patterns and modern standards.",
      icon: Layers
    },
    {
      title: "User-Centric Design",
      description: "Prioritizing the end-user by translating complex logic into intuitive, accessible interactions.",
      icon: UserCircle
    },
    {
      title: "Continuous Learning",
      description: "Constantly expanding my knowledge base to stay ahead of the curve with emerging technologies.",
      icon: BookOpen
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.div 
          className="about-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title gradient-text">About Me</h2>
          <p className="section-subtitle">
            I'm a Full Stack Developer blending analytical problem solving with fluid frontend aesthetics. 
            I bridge the gap between complex algorithms and beautiful, intuitive interfaces.
          </p>
        </motion.div>

        <div className="philosophy-grid">
          {cards.map((card, idx) => (
            <PhilosophyCard 
              key={idx} 
              title={card.title} 
              description={card.description} 
              icon={card.icon} 
              delay={idx * 0.15} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
