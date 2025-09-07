import React from 'react';
import styles from './Footer.module.css';
import { FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import AnimatedName from './AnimatedName';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerBottom}>
          <p className={styles.copyright}>© {new Date().getFullYear()} Huff Puff. All Rights Reserved.</p>
          <p className={styles.creatorTag}>Designed by <a href="https://bluepolaroid.com" target="_blank" rel="noopener noreferrer">bluepolaroid</a></p>
          <div className={styles.socialLinks}>
            <a href="#" aria-label="LinkedIn" className={styles.socialLink}><FaLinkedin /></a>
            <a href="#" aria-label="Twitter" className={styles.socialLink}><FaTwitter /></a>
            <a href="#" aria-label="Instagram" className={styles.socialLink}><FaInstagram /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;