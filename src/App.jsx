import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/header';
import Footer from './components/footer';
import Chatbot from './components/chatbot';

// Pages - USE SINGLE DOT './' NOT DOUBLE '../'
import WhiteTShirt from "./pages/WhiteTShirt";
import BlackTShirt from './pages/BlackTShirt';
import HoodieJacket from './pages/HoodieJacket';

function App() {
  return (
    <Router>
      <div className="app-container" style={{ backgroundColor: '#1a1a1a', color: 'white', minHeight: '100vh' }}>
        <Header />
        <main style={{ padding: '20px' }}>
          <Routes>
            <Route path="/" element={<WhiteTShirt />} /> 
            <Route path="/white-tshirt" element={<WhiteTShirt />} />
            <Route path="/black-tshirt" element={<BlackTShirt />} />
            <Route path="/hoodie-jacket" element={<HoodieJacket />} />
          </Routes>
        </main>
        <Chatbot />
        <Footer />
      </div>
    </Router>
  );
}

export default App;