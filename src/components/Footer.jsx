import React from 'react';
import { Mail } from 'lucide-react';
import './Footer.css';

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

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-content">
          
          <div className="footer-brand">
            <a href="#" className="logo gradient-text">HK.</a>
            <p className="footer-desc">Building the future, one line of code at a time.</p>
          </div>

          <div className="footer-social">
            <a href="https://github.com/harshit200615" target="_blank" rel="noopener noreferrer" className="footer-icon-link">
              <GithubIcon size={20} />
            </a>
            <a href="https://www.linkedin.com/in/harshitkumar77/" target="_blank" rel="noopener noreferrer" className="footer-icon-link">
              <LinkedinIcon size={20} />
            </a>
            <a href="mailto:harshitkumaramadevu77@gmail.com" className="footer-icon-link">
              <Mail size={20} />
            </a>
          </div>

        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Harshit Kumar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
