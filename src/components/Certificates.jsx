import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Award, Calendar, ShieldCheck } from 'lucide-react';
import cert1 from '../assets/cert1.png';
import cert2 from '../assets/cert2.png';
import cert3 from '../assets/cert3.png';
import './Certificates.css';

const CertificateCard = ({ title, issuer, date, image, link, delay }) => {
  return (
    <motion.div 
      className="certificate-card glass-panel"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
    >
      <div className="cert-image-container">
        <img src={image} alt={title} className="cert-image" onError={(e) => {
          e.target.src = 'https://via.placeholder.com/400x250?text=Certificate';
        }} />
        <div className="cert-overlay">
          <motion.a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="cert-link-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ExternalLink size={20} /> View Certificate
          </motion.a>
        </div>
      </div>
      
      <div className="cert-info">
        <div className="cert-badge">
          <Award size={14} />
          <span>Verified</span>
        </div>
        <h3 className="cert-title">{title}</h3>
        <p className="cert-issuer">{issuer}</p>
        <div className="cert-footer">
          <div className="cert-date">
            <Calendar size={14} />
            <span>{date}</span>
          </div>
          <ShieldCheck size={18} className="verified-icon" />
        </div>
      </div>
    </motion.div>
  );
};

const Certificates = () => {
  const certs = [
    {
      title: "Complete Skill Development course on DSA",
      issuer: "Skill Development",
      date: "Jun' 2025 - Jul' 2025",
      image: cert1,
      link: "#",
      delay: 0.1
    },
    {
      title: "The Code of Duty – Web Hackathon",
      issuer: "Hackathon Organization",
      date: "Mar' 2024",
      image: cert2,
      link: "#",
      delay: 0.2
    },
    {
      title: "Digital Systems: From Logic Gates to Processors",
      issuer: "Coursera",
      date: "Sep' 2024",
      image: cert3,
      link: "#",
      delay: 0.3
    }
  ];

  return (
    <section id="certificates" className="section certificates-section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title gradient-text-primary">Certifications</h2>
          <p className="section-subtitle">
            Formal recognition of specialized skills and academic excellence in computer science and engineering.
          </p>
        </motion.div>

        <div className="certificates-grid">
          {certs.map((cert, index) => (
            <CertificateCard key={index} {...cert} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
