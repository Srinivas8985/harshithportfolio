import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Education', to: 'education' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollY } = useScroll();
  
  // Transform scale and blur based on scroll
  const navScale = useTransform(scrollY, [0, 100], [1, 0.95]);
  const blurIntensity = useTransform(scrollY, [0, 100], ["blur(12px)", "blur(20px)"]);
  const shadowIntensity = useTransform(scrollY, [0, 100], ["0 0 10px rgba(0,0,0,0.1)", "0 10px 30px rgba(0,0,0,0.4)"]);

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.to);
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        className="navbar"
        style={{ scale: navScale, backdropFilter: blurIntensity, WebkitBackdropFilter: blurIntensity, boxShadow: shadowIntensity }}
      >
        <div className="nav-container">
          <Link to="home" spy={true} smooth={true} duration={500} className="logo-link">
            <span className="nav-brand gradient-text">HK.</span>
          </Link>

          {/* Desktop Menu */}
          <div className="desktop-menu">
            {navLinks.map((item) => (
              <div key={item.name} className="nav-link-wrapper">
                <Link
                  activeClass="nav-link-active"
                  className={`nav-link hoverable ${activeSection === item.to ? 'active' : ''}`}
                  to={item.to}
                  spy={true}
                  smooth={true}
                  duration={500}
                  onSetActive={() => setActiveSection(item.to)}
                >
                  {item.name}
                  <span className="nav-hover-line"></span>
                </Link>
              </div>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button className="mobile-menu-btn hoverable" onClick={toggleMenu}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <motion.div 
          className="mobile-dropdown"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <div className="mobile-dropdown-inner container">
            {navLinks.map((item) => (
              <div key={item.name} className="nav-link-wrapper">
                <Link
                  className="nav-link"
                  to={item.to}
                  spy={true}
                  smooth={true}
                  duration={500}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
};

export default Navbar;
