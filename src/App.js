import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Ethics from './components/Ethics'; // New component
import Fabrics from './components/Fabrics'; // New component
import Footer from './components/Footer';
import './App.css';

function App() {
  useEffect(() => {
    // Force page to top on refresh and prevent browser scroll memory
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    const handleScroll = () => {
      const reveals = document.querySelectorAll(".reveal");
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check to reveal elements already in view
    handleScroll(); 
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="App">
      <Navbar />
      
      <div className="reveal">
        <Hero />
      </div>

      <div className="reveal">
        <About />
      </div>

      <div className="reveal">
        <Services />
      </div>

      {/* Added Ethics Section */}
      <div className="reveal">
        <Ethics />
      </div>

      {/* Added Fabrics Section */}
      <div className="reveal">
        <Fabrics />
      </div>

      <Footer />
    </div>
  );
}

export default App;