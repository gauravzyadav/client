import React from 'react';
import { Link } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';

const Navbar = () => {
  const { balance } = useWallet();

  return (
    <nav className="bg-blue-600 p-4 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo / Home Link */}
        <Link to="/" className="text-2xl font-bold">
          ✈️ XTechon Flights
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-6">
          <Link to="/" className="hover:text-blue-200">Search Flights</Link>
          <Link to="/history" className="hover:text-blue-200">My Bookings</Link>
          
          {/* Wallet Display */}
          <div className="bg-white text-blue-800 px-4 py-1 rounded-full font-semibold">
            Wallet: ₹{balance.toLocaleString()}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;