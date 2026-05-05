import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section-new">
      <div className="side-label-vertical">ABOUT</div>

      <div className="about-main-content">
        <div className="about-text-col">
          <h2 className="about-main-heading">YOUR GLOBAL APPAREL PARTNER</h2>
          <h3 className="about-sub-heading">FROM CONCEPT TO DELIVERY</h3>
          <p className="about-description">
            Manufacturing, sourcing, and quality assurance powered by our advanced custom PLM system. 
            We deliver end-to-end apparel solutions with precision and consistency, ensuring every 
            product meets global standards. From concept development to final production, our 
            integrated workflow guarantees transparency, speed, and seamless collaboration.
          </p>

          <div className="about-features-grid">
            <div className="feature-box">
              <span className="feature-number">01</span>
              <p>Flexible business models designed to support short lead times, optimized costs, and scalable production volumes.</p>
            </div>
            <div className="feature-box">
              <span className="feature-number">02</span>
              <p>Sustainable product solutions focused on eco-friendly materials, responsible sourcing, and long-term environmental impact.</p>
            </div>
            <div className="feature-box">
              <span className="feature-number">03</span>
              <p>Strong global sourcing and production network across low-cost and duty-free regions to ensure efficiency and reliability.</p>
            </div>
            <div className="feature-box">
              <span className="feature-number">04</span>
              <p>Competitive pricing strategies combined with high-quality service to deliver maximum value across the entire supply chain.</p>
            </div>
          </div>
        </div>

        <div className="about-image-col">
          <div className="about-image-wrapper">
             {/* Updated with your specific image URL */}
             <img 
               src="https://home.paktex.com/assets/sectionimage1-CKfI92hq.webp" 
               alt="PTX Global Apparel Manufacturing" 
             />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;