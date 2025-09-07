import React, { useState, useEffect } from 'react';
import styles from './Hero.module.css';
import { motion } from 'framer-motion';

const Typewriter = ({ text }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.substring(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <h1 className={styles.tagline}>
      {displayedText}
      <motion.span
        className={styles.cursor}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      />
    </h1>
  );
};

const Hero = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.content}>
        <Typewriter text="Automate. Amplify. Achieve." />
        <div className={styles.buttonContainer}>
          <a href="#services" className="btn">View Services</a>
          <a href="#contact" className={`btn ${styles.btnOutline}`}>Contact Us</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;