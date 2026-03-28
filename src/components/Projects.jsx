import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import rojgarImg from '../assets/rojgar_cover.png';
import smsImg from '../assets/student_management_cover.png';
import './Projects.css';

const GithubIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.18-.33 6.5-1.5 6.5-7.17 0-1.65-.5-3-1.4-4.04.15-.37.7-1.92-.15-3.98 0 0-1.2-.38-3.9 1.45a13.4 13.4 0 0 0-7 0c-2.7-1.83-3.9-1.45-3.9-1.45-.85 2.06-.3 3.61-.15 3.98-1 .99-1.5 2.39-1.5 4.04 0 5.67 3.32 6.84 6.5 7.17A4.7 4.7 0 0 0 2 18v4"></path>
  </svg>
);

const projectsData = [
  {
    title: "Rojgar – Job Searching Platform",
    description: "Full-stack recruitment platform connecting job seekers and employers with job listings, profiles, and application tracking. Built REST APIs, authentication system, and optimized performance.",
    image: rojgarImg,
    techStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/harshit200615/RojgarDhundho",
    live: "#" 
  },
  {
    title: "Student Management System",
    description: "Web platform for managing student records, attendance, and academic performance with dashboards and secure access controls.",
    image: smsImg,
    techStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/harshit200615/Student-Management-System",
    live: "#"
  }
];

const ProjectCard = ({ project, idx }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Parallax calculations for image
  const imgX = useTransform(x, [-0.5, 0.5], ["-5%", "5%"]);
  const imgY = useTransform(y, [-0.5, 0.5], ["-5%", "5%"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set(e.clientX / rect.width - 0.5);
    y.set(e.clientY / rect.height - 0.5);
  };

  return (
    <motion.div 
      ref={cardRef}
      className="project-card glass-panel"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: idx * 0.2 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); x.set(0); y.set(0); }}
      whileHover={{ y: -8, scale: 1.02, borderColor: "#6366F1", boxShadow: "0 0 25px rgba(99, 102, 241, 0.4)" }}
    >
      <div className="shine-overlay"></div>
      
      <div className="project-image-wrapper">
        <motion.img 
          src={project.image} 
          alt={project.title} 
          className="project-image"
          style={{ x: isHovered ? imgX : 0, y: isHovered ? imgY : 0 }}
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ type: "tween", duration: 0.4 }}
        />
        <div className="project-image-overlay"></div>
      </div>
      
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        
        <div className="tech-stack">
          {project.techStack.map(tech => (
            <span key={tech} className="tech-pill">{tech}</span>
          ))}
        </div>
        
        <div className="project-links">
          <motion.a 
            href={project.github} target="_blank" rel="noopener noreferrer" 
            className="btn btn-outline icon-text-btn hoverable premium-btn-effect"
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          >
            <GithubIcon size={18} /> Code
          </motion.a>
          {project.live !== "#" && (
             <motion.a 
               href={project.live} target="_blank" rel="noopener noreferrer" 
               className="btn btn-primary icon-text-btn hoverable premium-btn-effect"
               whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
             >
              <ExternalLink size={18} /> Live Tour
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.div 
          className="projects-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title gradient-text">Featured Projects</h2>
          <p className="section-subtitle">
            A showcase of full-stack implementations demonstrating backend structuring, API integration, and frontend UI design.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projectsData.map((project, idx) => (
            <ProjectCard key={idx} project={project} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
