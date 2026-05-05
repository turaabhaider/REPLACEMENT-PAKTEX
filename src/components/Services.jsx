import React from 'react';
import './Services.css';

const Services = () => {
  const serviceData = [
    {
      id: "01",
      title: "Research & Development",
      description: "In-depth trend analysis, fabric sourcing, and market research to ensure your collection is built on strong insights. We focus on innovation, sustainability, and material selection to create a solid foundation for modern apparel.",
      image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070" // Replace with your image
    },
    {
      id: "02",
      title: "Design & Sampling",
      description: "From initial sketches to final samples, we transform creative ideas into high-quality garments. Our design team ensures attention to detail, accurate fittings, and refined aesthetics to match global fashion expectations.",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2070" // Replace with your image
    },
    {
      id: "03",
      title: "Production",
      description: "Advanced manufacturing processes combined with strict quality control ensure consistent output. We prioritize efficiency, durability, and precision to deliver garments that meet international standards and timelines.",
      image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=2070" // Replace with your image
    },
    {
      id: "04",
      title: "Operation Support",
      description: "Comprehensive operational support including logistics, compliance, and supply chain management. We streamline processes to ensure smooth coordination, timely delivery, and seamless global distribution.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070" // Replace with your image
    }
  ];

  return (
    <section id="services" className="services-section">
      {/* Bold vertical label as per previous instruction */}
      <div className="services-side-label">SERVICES</div>

      <div className="services-container">
        <div className="services-header">
          <h2 className="services-main-title">The Foundation of Any Collection</h2>
          <p className="services-sub-title">Complete apparel solutions for global standards.</p>
        </div>

        <div className="services-grid">
          {serviceData.map((service) => (
            <div key={service.id} className="service-card">
              {/* Image Container added above text */}
              <div className="service-image-box">
                <img src={service.image} alt={service.title} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;