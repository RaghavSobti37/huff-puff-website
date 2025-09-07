import React from 'react';
import { motion } from 'framer-motion';
import styles from './AnimatedName.module.css';

const AnimatedName = () => {
  const containerVariants = {
    initial: { width: '100%' },
    animate: {
      width: ['100%', '50%', '50%', '100%'],
      transition: {
        duration: 5,
        ease: "easeInOut",
        repeat: Infinity,
        repeatDelay: 1,
        times: [0, 0.4, 0.6, 1]
      }
    }
  };

  const autopilotVariants = {
    initial: { y: '100%', opacity: 0 },
    animate: {
      y: ['100%', '0%', '0%', '-100%'],
      opacity: [0, 1, 1, 0],
      transition: {
        duration: 5,
        ease: "easeInOut",
        repeat: Infinity,
        repeatDelay: 1,
        times: [0.3, 0.4, 0.6, 0.7]
      }
    }
  };

  return (
    <div className={styles.container}>
      <motion.div className={styles.huffPuffContainer} variants={containerVariants} initial="initial" animate="animate">
        <span className={styles.huffPuff}>HUFF PUFF</span>
      </motion.div>
      <motion.div className={styles.autopilotContainer} variants={autopilotVariants} initial="initial" animate="animate">
        <span className={styles.autopilot}>AUTOPILOT</span>
      </motion.div>
    </div>
  );
};

export default AnimatedName;