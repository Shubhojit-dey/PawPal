import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaPaw } from 'react-icons/fa';

const Footer = () => {
  const socialLinks = [
    { icon: <FaFacebook />, name: 'Facebook' },
    { icon: <FaTwitter />, name: 'Twitter' },
    { icon: <FaInstagram />, name: 'Instagram' }
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <motion.div 
          className="footer-brand"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3>
            <FaPaw style={{ marginRight: '10px', display: 'inline' }} />
            PawPal
          </h3>
          <p>Trusted Pet Care, On-Demand. Connecting loving pet owners with certified professionals since 2020.</p>
          <div className="social-links" style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href="#"
                style={{ 
                  color: '#BDC3C7', 
                  fontSize: '1.5rem',
                  transition: 'color 0.3s ease'
                }}
                whileHover={{ 
                  color: '#4A90E2',
                  scale: 1.2,
                  transition: { type: "spring", stiffness: 400 }
                }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          className="footer-links"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="link-group">
            <a href="#">About Us</a>
            <a href="#">Our Team</a>
            <a href="#">Careers</a>
            <a href="#">Press Kit</a>
          </div>
          <div className="link-group">
            <a href="#">Contact Support</a>
            <a href="#">Help Center</a>
            <a href="#">Service Areas</a>
            <a href="#">Partnerships</a>
          </div>
        </motion.div>
        
        <motion.div 
          className="newsletter"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p>Get Pet Care Tips & Special Offers</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <motion.button 
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Subscribe
            </motion.button>
          </div>
          <p style={{ fontSize: '0.8rem', marginTop: '1rem', color: '#7F8C8D' }}>
            Join 50,000+ pet parents receiving exclusive tips and offers
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;