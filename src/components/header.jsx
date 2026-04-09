import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const navStyle = { 
    margin: '0 15px', 
    color: '#fff', 
    textDecoration: 'none', 
    fontWeight: 'bold',
    transition: 'color 0.2s'
  };

  return (
    <header style={{ 
      borderBottom: '2px solid #ff6600', 
      padding: '1rem 2rem', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      backgroundColor: '#111' 
    }}>
      <div>
        <h1 style={{ color: '#ff6600', margin: 0, fontSize: '1.8rem' }}>SOLE & STYLE</h1>
        <p style={{ 
          color: '#ccc', 
          margin: 0, 
          fontSize: '0.75rem', 
          letterSpacing: '1px',
          textTransform: 'uppercase'
        }}>
          Highly Recommendable
        </p>
      </div>

      <nav>
        <Link to="/white-tshirt" style={navStyle} onMouseOver={(e) => e.target.style.color = '#ff6600'} onMouseOut={(e) => e.target.style.color = '#fff'}>White Tees</Link>
        <Link to="/black-tshirt" style={navStyle} onMouseOver={(e) => e.target.style.color = '#ff6600'} onMouseOut={(e) => e.target.style.color = '#fff'}>Black Tees</Link>
        <Link to="/hoodie-jacket" style={navStyle} onMouseOver={(e) => e.target.style.color = '#ff6600'} onMouseOut={(e) => e.target.style.color = '#fff'}>Hoodies</Link>
      </nav>
    </header>
  );
};

export default Header;