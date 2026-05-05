import React from 'react';
import './Shared.css'; 

const Fabric = () => {
  const fabricCategories = [
    { 
      id: 1, 
      name: "KNIT", 
      className: "knit",
      image: "https://home.paktex.com/assets/Knit-DyTOBR5B.webp"
    },
    { 
      id: 2, 
      name: "WOVEN", 
      className: "woven",
      image: "https://home.paktex.com/assets/Woven-yC6XDqOA.webp"
    },
    { 
      id: 3, 
      name: "OUTER WEAR", 
      className: "outerwear",
      image: "https://home.paktex.com/assets/Outerwear-BzLSMbOv.webp"
    },
    { 
      id: 4, 
      name: "ACTIVE WEAR", 
      className: "activewear",
      image: "https://home.paktex.com/assets/Activewear-CFdd_lGu.webp"
    },
    { 
      id: 5, 
      name: "DENIM", 
      className: "denim",
      image: "https://home.paktex.com/assets/Denim-C24LFFHO.webp"
    },
    { 
      id: 6, 
      name: "ACCESSORIES", 
      className: "accessories",
      image: "https://home.paktex.com/assets/Acessories-RMIkIM8Q.webp"
    }
  ];

  return (
    <section id="fabrics" className="fabrics-wrapper">
      <div className="side-label-vertical">FABRIC</div>
      <div className="fabrics-content">
        <div className="fabrics-grid">
          {fabricCategories.map((item) => (
            <div 
              key={item.id} 
              className={`fabric-card-premium ${item.className}`}
              style={{ 
                backgroundImage: `url(${item.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="fabric-overlay">
                <h3 className="fabric-label">{item.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fabric;