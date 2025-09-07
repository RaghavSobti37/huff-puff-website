import React, { useState, useEffect } from 'react';
import HpaLogo from '../assets/logo.svg';
import styles from './Header.module.css';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleNav = () => setIsNavOpen(!isNavOpen);

  const navVariants = {
    open: { opacity: 1, x: 0 },
    closed: { opacity: 0, x: "100%" }
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <nav className={`container ${styles.nav}`}>
        <a href="#home" className={styles.logoContainer}>
          <img src={HpaLogo} alt="Huff Puff Logo" className={styles.logo} />
          <span className={styles.brandName}>HUFF PUFF</span>
        </a>
        
        <div className={styles.desktopNav}>
          <a href="#services" className={styles.navLink}>Services</a>
          <a href="#about" className={styles.navLink}>About Us</a>
          <a href="#contact" className={styles.navLink}>Contact</a>
        </div>
        <div className={styles.mobileNavToggle} onClick={toggleNav}>
          {isNavOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </div>
        <motion.div
          className={styles.mobileNav}
          initial="closed"
          animate={isNavOpen ? "open" : "closed"}
          variants={navVariants}
          transition={{ type: "tween" }}
        >
          <a href="#services" onClick={toggleNav} className={styles.mobileNavLink}>Services</a>
          <a href="#about" onClick={toggleNav} className={styles.mobileNavLink}>About Us</a>
          <a href="#contact" onClick={toggleNav} className={styles.mobileNavLink}>Contact</a>
        </motion.div>
      </nav>
    </header>
  );
};

export default Header;