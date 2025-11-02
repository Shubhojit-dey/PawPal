import React from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaSearch, FaCalendarCheck } from 'react-icons/fa';

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaUser />,
      title: "Tell Us About Your Pet",
      description: "Briefly describe your furry friend and what they need—a check-up, a haircut, or a friend while you're away."
    },
    {
      icon: <FaSearch />,
      title: "Find Your Perfect Match",
      description: "We instantly show you nearby, top-rated professionals with available slots and real reviews."
    },
    {
      icon: <FaCalendarCheck />,
      title: "Book & Relax",
      description: "Secure your appointment in seconds. Receive reminders and updates, all in one place."
    }
  ];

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section className="how-it-works">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Get Started in Three Pawsitive Steps
      </motion.h2>
      
      <motion.div 
        className="steps-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {steps.map((step, index) => (
          <motion.div
            key={index}
            className="step"
            variants={itemVariants}
            whileHover={{ 
              y: -10,
              transition: { type: "spring", stiffness: 300 }
            }}
          >
            <div className="step-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default HowItWorks;