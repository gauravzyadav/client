import React, { createContext, useState, useContext } from 'react';

const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  // Requirement: Default wallet balance ₹50,000
  const [balance, setBalance] = useState(50000);

  // Function to deduct money (Returns true if successful, false if insufficient)
  const deductAmount = (amount) => {
    if (balance >= amount) {
      setBalance((prev) => prev - amount);
      return true;
    }
    return false;
  };

  return (
    <WalletContext.Provider value={{ balance, deductAmount }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);