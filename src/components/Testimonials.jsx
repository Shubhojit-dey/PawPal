import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "I was in a panic when my dog got sick on a weekend. PawPal found me a vet within an hour. The service was exceptional and my Max recovered quickly!",
      name: "Sarah M.",
      role: "Dog Owner",
      avatar: "SM"
    },
    {
      quote: "Our regular sitter uses PawPal, and the service gives us so much peace of mind while we're traveling. We get photo updates and our cats are always happy!",
      name: "The Johnson Family",
      role: "Cat Owners",
      avatar: "TJ"
    },
    {
      quote: "Booking a groomer has never been easier. I can see availability and reviews right away. My rabbit Fluffy always comes back looking fabulous!",
      name: "David L.",
      role: "Rabbit Owner",
      avatar: "DL"
    },
    {
      quote: "As a busy professional, PawPal has been a lifesaver. The dog walkers are reliable and my Labrador gets the exercise he needs. Highly recommended!",
      name: "Priya K.",
      role: "Working Pet Parent",
      avatar: "PK"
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
    <section className="testimonials">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Loved by Pets & Their Parents
      </motion.h2>
      
      <motion.div 
        className="testimonials-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="testimonial-card"
            variants={itemVariants}
            whileHover={{ 
              y: -5,
              transition: { type: "spring", stiffness: 300 }
            }}
          >
            <p className="quote">"{testimonial.quote}"</p>
            <div className="testimonial-author">
              <div className="author-avatar">
                {testimonial.avatar}
              </div>
              <div>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Testimonials;