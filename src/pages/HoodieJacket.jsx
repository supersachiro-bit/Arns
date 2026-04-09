import React from 'react';

// Import images from assets - matching your exact file names
import hoodie1 from '../assets/Hoodie1.jpg';
import hoodie2 from '../assets/Hoodie2.jpg';
import hoodie3 from '../assets/Hoodie3.jpg';
import hoodie4 from '../assets/Hoodie4.jpg';
import hoodie5 from '../assets/Hoodie5.jpg';

const HoodieJacket = () => {
  const products = [
    { id: 1, name: "Core Fleece Pullover", price: "$55", description: "Soft-brushed interior for maximum warmth.", image: hoodie1 },
    { id: 2, name: "Full-Zip Tech Jacket", price: "$75", description: "Water-resistant material with zip pockets.", image: hoodie2 },
    { id: 3, name: "Desert Sand Hoodie", price: "$60", description: "Earth-toned oversized comfort.", image: hoodie3 },
    { id: 4, name: "Lightweight Sun-Pro", price: "$45", description: "UV-protective fabric for summer breezes.", image: hoodie4 },
    { id: 5, name: "Heavyweight Boxy Hoodie", price: "$85", description: "14oz durable cotton for a premium structure.", image: hoodie5 }
  ];

  const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' };
  const cardStyle = { border: '1px solid #333', padding: '15px', borderRadius: '8px', backgroundColor: '#222', textAlign: 'center' };
  const imgStyle = { width: '100%', height: '250px', objectFit: 'cover', borderRadius: '4px', marginBottom: '10px' };

  return (
    <div HoodieJacket="page-container">
      <h2 style={{ color: '#ff6600' }}>Hoodies & Jackets</h2>
      <div style={gridStyle}>
        {products.map(item => (
          <div key={item.id} style={cardStyle}>
            <img src={item.image} alt={item.name} style={imgStyle} />
            <h3>{item.name}</h3>
            <p style={{ color: '#aaa' }}>{item.description}</p>
            <span style={{ color: '#ff6600', fontWeight: 'bold' }}>{item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HoodieJacket;