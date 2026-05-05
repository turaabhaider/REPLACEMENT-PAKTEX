import React from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <>
      {/* NEWSLETTER SECTION */}
      <section id="news" className="newsletter">
        <div className="newsletter-text">
          <h2>NEWSLETTER</h2>
          <p>To receive our updates via email</p>
        </div>
        <form className="newsletter-form">
          <input type="email" placeholder="Email Address" required />
          <button type="submit">SUBMIT</button>
        </form>
      </section>

      {/* MAIN FOOTER SECTION */}
      <footer className="main-footer">
        <div className="footer-contact">
          <h2>WE ARE HERE</h2>
          <p>
            We are your trusted authentic low cost sourcing partner, always ready
            to create real benefits in your supply chain.
          </p>
          
          <div className="contact-details">
            <div>📍 Laguna Beach, CA 92651</div>
            <div>📞 1 (949) 283-9554</div> 
            <div>🕒 Mon — Sat | 9:00 AM — 6:00 PM</div>
          </div>
        </div>

<div className="footer-social">
  <h2>FOLLOW US</h2>
  <div className="social-icons">
    {/* Facebook Link */}
    <a 
      href="https://www.facebook.com/PakistanTextileExchange" 
      className="social-icon-link" 
      target="_blank" 
      rel="noopener noreferrer"
    >
      <FaFacebookF />
    </a>

    {/* Instagram Link */}
    <a 
      href="https://www.instagram.com/theptxofficial/?hl=en" 
      className="social-icon-link" 
      target="_blank" 
      rel="noopener noreferrer"
    >
      <FaInstagram />
    </a>

    {/* Email/Mailto Link (Using the Linkedin Icon slot or add a new one) */}
    <a 
      href="mailto:david@paktex.com" 
      className="social-icon-link"
    >
      <FaLinkedinIn /> 
    </a>

    {/* Twitter Link */}
    <a 
      href="#" 
      className="social-icon-link" 
      target="_blank" 
      rel="noopener noreferrer"
    >
      <FaTwitter />
    </a>
  </div>
</div>
      </footer>

      {/* BOTTOM COPYRIGHT BAR */}
      <div className="copyright-bar">
        <div className="footer-icons-bottom">
          <a href="#" className="social-icon-link"><FaFacebookF /></a>
          <a href="#" className="social-icon-link"><FaInstagram /></a>
          <a href="#" className="social-icon-link"><FaLinkedinIn /></a>
          <a href="#" className="social-icon-link"><FaTwitter /></a>
        </div>
        <p>© 2026 Copyright: Paktex.com</p>
      </div>
    </>
  );
};

export default Footer;