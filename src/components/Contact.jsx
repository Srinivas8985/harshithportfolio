import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Check } from 'lucide-react';
import './Contact.css';

const GithubIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.18-.33 6.5-1.5 6.5-7.17 0-1.65-.5-3-1.4-4.04.15-.37.7-1.92-.15-3.98 0 0-1.2-.38-3.9 1.45a13.4 13.4 0 0 0-7 0c-2.7-1.83-3.9-1.45-3.9-1.45-.85 2.06-.3 3.61-.15 3.98-1 .99-1.5 2.39-1.5 4.04 0 5.67 3.32 6.84 6.5 7.17A4.7 4.7 0 0 0 2 18v4"></path>
  </svg>
);

const LinkedinIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success

  const handleSubmit = (e) => {
    e.preventDefault();
    if(status !== 'idle') return;
    
    setStatus('submitting');
    // Simulate network delay
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000); // Reset after 3 seconds
    }, 1500);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div 
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title gradient-text">Get In Touch</h2>
          <p className="section-subtitle">
            Whether you have a question, a project proposal, or just want to connect, feel free to reach out.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Left Side: Contact Info */}
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="contact-info-title">Let's build something amazing together</h3>
            <p className="contact-info-desc">
              I'm currently open for new opportunities and exciting projects.
            </p>

            <div className="contact-links">
              <a href="mailto:harshitkumaramadevu77@gmail.com" className="contact-link-item glass-panel hoverable">
                <div className="icon-box"><Mail size={20} /></div>
                <span>harshitkumaramadevu77@gmail.com</span>
              </a>
              <a href="https://github.com/harshit200615" target="_blank" rel="noopener noreferrer" className="contact-link-item glass-panel hoverable">
                <div className="icon-box"><GithubIcon size={20} /></div>
                <span>github.com/harshit200615</span>
              </a>
              <a href="https://www.linkedin.com/in/harshitkumar77/" target="_blank" rel="noopener noreferrer" className="contact-link-item glass-panel hoverable">
                <div className="icon-box"><LinkedinIcon size={20} /></div>
                <span>linkedin.com/in/harshitkumar77</span>
              </a>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div 
            className="contact-form-wrapper glass-panel"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="input-group">
                <input 
                  type="text" 
                  id="name" 
                  className="hoverable"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required 
                />
                <label htmlFor="name">Name</label>
              </div>

              <div className="input-group">
                <input 
                  type="email" 
                  id="email" 
                  className="hoverable"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required 
                />
                <label htmlFor="email">Email</label>
              </div>

              <div className="input-group">
                <textarea 
                  id="message" 
                  rows="4"
                  className="hoverable"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required 
                ></textarea>
                <label htmlFor="message">Message</label>
              </div>

              <motion.button 
                type="submit" 
                className={`btn submit-btn ${status === 'success' ? 'btn-success' : 'btn-primary'} hoverable premium-btn-effect`}
                whileHover={status !== 'success' ? { scale: 1.02 } : {}}
                whileTap={status !== 'success' ? { scale: 0.98 } : {}}
                disabled={status !== 'idle'}
              >
                <AnimatePresence mode="wait">
                  {status === 'idle' && (
                    <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="btn-content">
                      Send Message <Send size={18} />
                    </motion.div>
                  )}
                  {status === 'submitting' && (
                    <motion.div key="submitting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="btn-content">
                      <div className="loading-spinner"></div> Sending...
                    </motion.div>
                  )}
                  {status === 'success' && (
                    <motion.div key="success" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="btn-content">
                      Sent <Check size={18} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
