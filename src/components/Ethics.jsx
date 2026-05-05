import React from 'react';
import './Shared.css';

const Ethics = () => {
  const certifications = [
    { id: "01", name: "GOTS Certified", desc: "Global Organic Textile Standard." },
    { id: "02", name: "WRAP Certified", desc: "Worldwide Responsible Accredited Production." },
    { id: "03", name: "OEKO-TEX Standard", desc: "Tested for safety and trust." }
  ];

  return (
    <section id="ethics" className="ethics-wrapper">
      <div className="side-label-vertical">ETHICS</div>
      <div className="ethics-content">
        <div className="ethics-text-grid">
          <div className="ethics-intro">
            <h2 className="section-title-main">OBJECTIVES AND PRACTICES</h2>
            <p className="ethics-description">We align business objectives to create a positive impact.</p>
            <div className="sustainability-box">
              <h3>SUSTAINABILITY</h3>
              <p>Reuse, recycle, reborn — we protect our planet.</p>
            </div>
          </div>
          <div className="cert-side-container">
            <h4 className="cert-header">TRUSTED CERTIFICATIONS</h4>
            <div className="cert-stack">
              {certifications.map((cert) => (
                <div key={cert.id} className="cert-item-premium">
                  <span className="cert-id">{cert.id}</span>
                  <div className="cert-info">
                    <h5>{cert.name}</h5>
                    <p>{cert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="quote-banner-premium">
          <blockquote className="premium-quote">
            "YOU CANNOT MAKE A GOOD ECONOMICS OUT OF A BAD ETHICS."
            <cite>— Ezra Pound</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Ethics;