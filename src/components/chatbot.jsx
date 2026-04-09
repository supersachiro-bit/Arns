import React, { useState } from 'react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages] = useState([
    { sender: 'SoleMate', text: 'Hi! Looking for the most highly recommendable styles?' },
    { sender: 'SoleMate', text: 'Our Black Tee collection is currently trending. Want to see more?' }
  ]);

  return (
    <div style={{ position: 'fixed', bottom: '25px', right: '25px', zIndex: 1000, fontFamily: 'Arial, sans-serif' }}>
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          backgroundColor: '#ff6600',
          color: 'white',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          border: 'none',
          cursor: 'pointer',
          fontSize: '24px',
          boxShadow: '0px 4px 15px rgba(0,0,0,0.3)'
        }}
      >
        {isOpen ? '✕' : '💬'}
      </button>
      
      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          bottom: '75px',
          right: '0',
          width: '300px',
          backgroundColor: '#1a1a1a',
          border: '1px solid #333',
          borderRadius: '12px',
          boxShadow: '0px 10px 25px rgba(0,0,0,0.5)',
          overflow: 'hidden'
        }}>
          <div style={{ backgroundColor: '#ff6600', color: 'white', padding: '12px', fontWeight: 'bold' }}>
            SoleMate Support
          </div>
          
          <div style={{ padding: '15px', height: '250px', overflowY: 'auto', backgroundColor: '#222' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ marginBottom: '12px', fontSize: '14px' }}>
                <strong style={{ color: '#ff6600' }}>{msg.sender}:</strong>
                <p style={{ margin: '4px 0', color: '#eee', backgroundColor: '#333', padding: '8px', borderRadius: '8px' }}>
                  {msg.text}
                </p>
              </div>
            ))}
          </div>

          <div style={{ padding: '10px', display: 'flex', borderTop: '1px solid #333' }}>
            <input type="text" placeholder="Type..." style={{ flex: 1, padding: '5px', borderRadius: '4px', border: '1px solid #444', backgroundColor: '#111', color: 'white' }} />
            <button style={{ marginLeft: '5px', color: '#ff6600', background: 'none', border: 'none', cursor: 'pointer' }}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;