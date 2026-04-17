import { useState, useEffect } from 'react';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];
  const activeSection = useScrollSpy(navItems.map(item => item.id), 150);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const containerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } }
  };

  return (
    <motion.header 
      className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="container navbar-container">
        <motion.a 
          href="#hero" 
          className="navbar-logo interactive"
          variants={itemVariants}
          whileHover={{ scale: 1.05, textShadow: "0px 0px 8px rgb(255,255,255)" }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          BRIJESH<motion.span 
            className="accent-dot"
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >.</motion.span>
        </motion.a>

        <nav className="desktop-nav">
          {navItems.map((item, index) => (
            <motion.a 
              key={item.id} 
              href={`#${item.id}`}
              className={`nav-link interactive ${activeSection === item.id ? 'active' : ''}`}
              variants={itemVariants}
              whileHover={{ y: -3, scale: 1.05, textShadow: "0px 0px 8px rgb(255,255,255)" }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        <motion.button 
          className="mobile-toggle interactive" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          variants={itemVariants}
        >
          {mobileMenuOpen ? <FiX size={32} /> : <FiMenu size={32} />}
        </motion.button>
      </div>

      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          {navItems.map(item => (
            <a 
              key={item.id} 
              href={`#${item.id}`}
              className="nav-link interactive"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="/Portfolio.pdf" 
            target="_blank"
            className="nav-link interactive"
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: 'var(--accent-primary)', marginTop: '2rem' }}
          >
            RESUME
          </a>
        </nav>
      </div>
    </motion.header>
  );
};

export default Navbar;
