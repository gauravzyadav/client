import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './context/WalletContext';
import Navbar from './components/Navbar';

// IMPORT THE REAL PAGES HERE
import Home from './pages/Home'; 
import History from './pages/History';

function App() {
  return (
    <WalletProvider>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Navbar />
          <Routes>
            {/* Route to the real Home component */}
            <Route path="/" element={<Home />} />
            
            {/* Route to the real History component */}
            <Route path="/history" element={<History />} />
          </Routes>
        </div>
      </Router>
    </WalletProvider>
  );
}

export default App;