import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <div id="home" className="hero-container">
      <div className="hero-overlay"></div>
      <div className="hero-content-box reveal active">
        <h1>Professional <br/> Apparel Solutions.</h1>
        <p>Precision sourcing and manufacturing for global brands.</p>
      </div>
    </div>
  );
};

export default Hero;