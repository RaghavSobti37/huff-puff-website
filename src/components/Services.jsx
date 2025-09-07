import React from 'react';
import styles from './Services.module.css';
import { motion } from 'framer-motion';
import AutomationBg from '../assets/automation-bg.jpeg';
import ProductionBg from '../assets/production_bg.jpeg';

const ServiceCard = ({ title, description, analogy, image, reverse = false }) => {
  return (
    <motion.div
      className={`${styles.serviceCard} ${reverse ? styles.reverse : ''}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className={styles.imageContainer}>
        <img src={image} alt={title} className={styles.image} />
      </div>
      <div className={styles.textContainer}>
        <h3>{title}</h3>
        <p>{description}</p>
        <p className={styles.analogy}>"{analogy}"</p>
        <a href="#contact" className="btn">Learn More</a>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const servicesData = [
    {
      title: 'Automation Services',
      description: 'We build bespoke applications and services to streamline your business. From shop billing to enterprise ERP systems, we automate your workflows and simplify data collection, freeing you to focus on what matters.',
      analogy: "Our code is the script for your business's success story.",
      image: AutomationBg,
    },
    {
      title: 'Production Services',
      description: 'We provide end-to-end production for your creative projects. Our AI-assisted planning brings autopilot-level efficiency to brand shoots, music videos, and feature films, from the first storyboard to the final cut.',
      analogy: 'Your creative vision, executed with machine-like precision.',
      image: ProductionBg,
    }
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="section-title">Our Dual Expertise</h2>
        <ServiceCard {...servicesData[0]} />
        <ServiceCard {...servicesData[1]} reverse={true} />
      </div>
    </section>
  );
};

export default Services;