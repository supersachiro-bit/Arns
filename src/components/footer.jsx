import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      padding: '3rem 2rem',
      textAlign: 'center',
      marginTop: '50px',
      borderTop: '1px solid #333',
      backgroundColor: '#111',
      color: '#fff'
    }}>
      <div style={{ marginBottom: '15px' }}>
        <h2 style={{ color: '#ff6600', margin: '0 0 5px 0', fontSize: '1.4rem' }}>SOLE & STYLE</h2>
        <p style={{ color: '#aaa', fontSize: '0.85rem', margin: 0 }}>
          The Most Highly Recommendable Apparel in the Region.
        </p>
      </div>

      <div style={{ margin: '20px 0' }}>
        <a href="#" style={{ color: '#ff6600', textDecoration: 'none', margin: '0 10px', fontSize: '0.9rem' }}>Privacy Policy</a>
        <a href="#" style={{ color: '#ff6600', textDecoration: 'none', margin: '0 10px', fontSize: '0.9rem' }}>Terms of Service</a>
        <a href="#" style={{ color: '#ff6600', textDecoration: 'none', margin: '0 10px', fontSize: '0.9rem' }}>Contact Us</a>
      </div>

      <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '20px' }}>
        &copy; {new Date().getFullYear()} Footwear Gallery & Apparel. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;