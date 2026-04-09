import React from 'react';

const WhiteTShirt = () => {
  const products = [
    { id: 1, name: "Classic Essential Crew", price: "$25", description: "Heavyweight cotton for everyday wear." },
    { id: 2, name: "Oversized Street-Tee", price: "$35", description: "Drop-shoulder fit for a modern silhouette." },
    { id: 3, name: "Performance Tech-Base", price: "$30", description: "Moisture-wicking fabric for active lifestyles." },
    { id: 4, name: "Vintage Boxy Fit", price: "$28", description: "Slightly cropped with a thick neck rib." },
    { id: 5, name: "Premium Pima Cotton", price: "$45", description: "Ultra-soft luxury feel for elevated looks." }
  ];

  return (
    <div WhiteTShirt="page-container">
      <h2 style={{ color: '#ff6600' }}>White T-Shirt Collection</h2>
      <div style={gridStyle}>
        {products.map(item => (
          <div key={item.id} style={cardStyle}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span style={{ color: '#ff6600', fontWeight: 'bold' }}>{item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Shared styles (You can move these to App.css)
const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' };
const cardStyle = { border: '1px solid #333', padding: '15px', borderRadius: '8px', backgroundColor: '#222' };

export default WhiteTShirt;