import React from 'react';
import styles from './About.module.css';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <h1 className="section-title">Our Core Identity</h1>
        <motion.div
          className={styles.grid}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          
            
          
          <div className={styles.textContainer}>
            <p>
              At Huff Puff Autopilot, we live at the intersection of <span className={styles.highlight}>art and algorithm</span>. We are a unique blend of <span className={styles.highlight}>creators</span> and <span className={styles.highlight}>engineers</span>, storytellers and systems architects.
            </p>
            <p>
              The 'Huff Puff' is the relentless, hands-on creative drive—the <span className={styles.highlight}>grit</span> behind a perfect shot, the passion in a line of dialogue. The 'Autopilot' is the intelligent, efficient <span className={styles.highlight}>automation</span> that makes it all possible—the elegant code that streamlines complexity and the AI that uncovers new possibilities.
            </p>
            <p>
              We believe the most powerful results come from integrating human <span className={styles.highlight}>ambition</span> with artificial <span className={styles.highlight}>intelligence</span>. Our mission is to be the essential engine for creators and brands, turning your most complex challenges into effortless achievements.
            </p>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;