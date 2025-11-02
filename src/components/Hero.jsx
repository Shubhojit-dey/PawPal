import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section className="hero">
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={itemVariants}>
          All Your Pet's Needs. One Trusted Friend.
        </motion.h1>
        <motion.p variants={itemVariants}>
          PawPal connects you with certified vets, loving sitters, and expert groomers 
          at the tap of a button. Give your pet the care they deserve, effortlessly.
        </motion.p>
        <motion.button 
          className="cta-button primary"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Book a Service
        </motion.button>
      </motion.div>
      <motion.div 
        className="hero-image"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
      >
        <div className="placeholder-image">
          🐾 Happy Pets Gallery 🐕
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;