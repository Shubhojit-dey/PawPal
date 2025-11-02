import React from 'react';
import './styles/App.css';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-content">
          <div className="logo">🐾 PawPal</div>
          <div className="nav-links">
            <a href="#how-it-works">How It Works</a>
            <a href="#services">Services</a>
            <a href="#testimonials">Testimonials</a>
            <button className="cta-button nav-cta">Book a Service</button>
          </div>
        </div>
      </nav>

      <Hero />
      <HowItWorks />
      <Services />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;