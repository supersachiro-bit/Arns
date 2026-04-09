import React from 'react';

const BlackTShirt = () => {
  const products = [
    { id: 1, name: "Midnight Stealth Tee", price: "$28", description: "Deep black dye that won't fade." },
    { id: 2, name: "Urban Graphic Tee", price: "$32", description: "Minimalist white logo on chest." },
    { id: 3, name: "Relaxed V-Neck", price: "$25", description: "Perfect for layering under jackets." },
    { id: 4, name: "Longline Curved Hem", price: "$30", description: "Modern elongated cut for street style." },
    { id: 5, name: "Thermal Heavyweight", price: "$40", description: "Thick fabric for colder evenings." }
  ];

  return (
    <div BlackTShirt="page-container">
      <h2 style={{ color: '#ff6600' }}>Black T-Shirt Collection</h2>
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

const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' };
const cardStyle = { border: '1px solid #333', padding: '15px', borderRadius: '8px', backgroundColor: '#222' };

export default BlackTShirt;