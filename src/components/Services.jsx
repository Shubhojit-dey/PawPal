import React from 'react';
import { motion } from 'framer-motion';
import { FaStethoscope, FaHome, FaCut, FaHeart, FaPaw } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaStethoscope />,
      title: "Veterinary Care",
      description: "From routine vaccinations to urgent consultations, find licensed vets ready to help. Your pet's health is our top priority.",
      stats: "500+ Certified Vets"
    },
    {
      icon: <FaHome />,
      title: "Pet Sitting & Walking",
      description: "Going on a trip or working late? Find loving, verified sitters and walkers to keep your pet happy and active.",
      stats: "1,200+ Trusted Sitters"
    },
    {
      icon: <FaCut />,
      title: "Professional Grooming",
      description: "Keep your pet looking and feeling their best with our network of skilled groomers for baths, trims, and full styling.",
      stats: "300+ Expert Groomers"
    },
    {
      icon: <FaHeart />,
      title: "Pet Training",
      description: "Professional trainers to help with obedience, behavior issues, and special skills training for your furry friend.",
      stats: "200+ Expert Trainers"
    },
    {
      icon: <FaPaw />,
      title: "Pet Daycare",
      description: "Safe and fun daycare centers where your pet can socialize and play while you're at work or busy.",
      stats: "150+ Daycare Centers"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section className="services">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        The Care Your Pet Will Love
      </motion.h2>
      
      <motion.div 
        className="services-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="service-card"
            variants={itemVariants}
            whileHover={{ 
              y: -10,
              transition: { type: "spring", stiffness: 300 }
            }}
          >
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <motion.div 
              className="service-stats"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{
                marginTop: '1rem',
                padding: '0.5rem',
                background: 'rgba(74, 144, 226, 0.1)',
                borderRadius: '8px',
                fontSize: '0.9rem',
                color: '#4A90E2',
                fontWeight: '600'
              }}
            >
              {service.stats}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.button 
        className="cta-button secondary"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Find a Service Provider
      </motion.button>
    </section>
  );
};

export default Services;