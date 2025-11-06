import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

const CreditContext = createContext();

export function useCreditContext() {
  const context = useContext(CreditContext);
  if (!context) {
    throw new Error('useCreditContext must be used within a CreditProvider');
  }
  return context;
}

export function CreditProvider({ children }) {
  const { address, isConnected } = useAccount();
  const [creditData, setCreditData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mock credit assessment API
  const assessCreditScore = async (walletAddress) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock credit scoring logic based on wallet address
    const addressHash = walletAddress.toLowerCase();
    const lastChar = addressHash.slice(-1);
    
    let tier, score, maxLTV;
    
    if (['a', 'b', 'c', 'd', 'e', 'f'].includes(lastChar)) {
      tier = 'A';
      score = 750 + Math.floor(Math.random() * 100);
      maxLTV = 1.4; // 140% of collateral
    } else if (['1', '2', '3', '4', '5'].includes(lastChar)) {
      tier = 'B';
      score = 650 + Math.floor(Math.random() * 100);
      maxLTV = 1.2; // 120% of collateral
    } else {
      tier = 'C';
      score = 550 + Math.floor(Math.random() * 100);
      maxLTV = 1.1; // 110% of collateral
    }

    const mockData = {
      walletAddress,
      creditScoreTier: tier,
      creditScore: score,
      maxLoanToValue: maxLTV,
      lastAssessmentDate: new Date().toISOString(),
      riskProfile: tier === 'A' ? 'Low Risk' : tier === 'B' ? 'Medium Risk' : 'High Risk',
      interestRate: tier === 'A' ? 5.5 : tier === 'B' ? 7.5 : 9.5,
    };

    setCreditData(mockData);
    setLoading(false);
    return mockData;
  };

  useEffect(() => {
    if (isConnected && address && !creditData) {
      assessCreditScore(address);
    } else if (!isConnected) {
      setCreditData(null);
    }
  }, [isConnected, address]);

  const refreshCreditScore = () => {
    if (address) {
      assessCreditScore(address);
    }
  };

  return (
    <CreditContext.Provider
      value={{
        creditData,
        loading,
        refreshCreditScore,
        assessCreditScore,
      }}
    >
      {children}
    </CreditContext.Provider>
  );
}