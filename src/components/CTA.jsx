import React from 'react';

const CTA = () => {
  const styles = {
    ctaSection: {
      backgroundColor: 'var(--deep-charcoal)',
      color: 'var(--pure-white)',
      textAlign: 'center',
      padding: '6rem var(--container-padding)',
    },
    title: {
      color: 'var(--pure-white)',
      marginBottom: '1.5rem',
    },
    text: {
      color: 'var(--light-gray)',
      maxWidth: '600px',
      margin: '0 auto 2.5rem auto',
    },
    ctaButton: {
      display: 'inline-block',
      padding: '1rem 2.5rem',
      backgroundColor: 'var(--primary-yellow)',
      color: 'var(--deep-charcoal)',
      borderRadius: '5px',
      fontWeight: '700',
      fontSize: '1rem',
      textDecoration: 'none',
    }
  };

  return (
    <section id="contact" style={styles.ctaSection}>
      <div className="container">
        <h2 style={styles.title}>Ready to Build Your Vision?</h2>
        <p style={styles.text}>
          Whether you need to automate a complex workflow or produce a stunning visual campaign, our integrated approach delivers unparalleled results. Let's discuss how we can amplify your project.
        </p>
        <a href="mailto:raghavsobti37@gmail.com" style={styles.ctaButton}>
          Start the Conversation
        </a>
      </div>
    </section>
  );
};

export default CTA;