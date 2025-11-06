import React, { createContext, useContext, useState } from 'react';
import { useAccount } from 'wagmi';

const LoanContext = createContext();

export function useLoanContext() {
  const context = useContext(LoanContext);
  if (!context) {
    throw new Error('useLoanContext must be used within a LoanProvider');
  }
  return context;
}

export function LoanProvider({ children }) {
  const { address } = useAccount();
  const [loans, setLoans] = useState([]);
  const [lenderPositions, setLenderPositions] = useState([]);
  const [loading, setLoading] = useState(false);

  const createLoan = async (collateralAmount, borrowAmount, creditTier) => {
    setLoading(true);
    
    // Simulate transaction delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newLoan = {
      loanId: `loan_${Date.now()}`,
      borrowerAddress: address,
      collateralAmount: parseFloat(collateralAmount),
      borrowedAmount: parseFloat(borrowAmount),
      interestRate: creditTier === 'A' ? 5.5 : creditTier === 'B' ? 7.5 : 9.5,
      repaymentDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
      status: 'active',
      creditScoreSnapshot: creditTier,
      createdAt: new Date().toISOString(),
    };

    setLoans(prev => [...prev, newLoan]);
    setLoading(false);
    return newLoan;
  };

  const repayLoan = async (loanId) => {
    setLoading(true);
    
    // Simulate transaction delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setLoans(prev => 
      prev.map(loan => 
        loan.loanId === loanId 
          ? { ...loan, status: 'repaid', repaidAt: new Date().toISOString() }
          : loan
      )
    );
    
    setLoading(false);
  };

  const contributeToPool = async (poolId, amount) => {
    setLoading(true);
    
    // Simulate transaction delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newPosition = {
      positionId: `pos_${Date.now()}`,
      lenderAddress: address,
      poolId,
      amount: parseFloat(amount),
      createdAt: new Date().toISOString(),
      estimatedAPY: poolId === 'pool_a' ? 6.5 : poolId === 'pool_b' ? 8.5 : 10.5,
    };

    setLenderPositions(prev => [...prev, newPosition]);
    setLoading(false);
    return newPosition;
  };

  const getActiveLoans = () => loans.filter(loan => loan.status === 'active');
  const getTotalBorrowed = () => loans.reduce((sum, loan) => loan.status === 'active' ? sum + loan.borrowedAmount : sum, 0);
  const getTotalCollateral = () => loans.reduce((sum, loan) => loan.status === 'active' ? sum + loan.collateralAmount : sum, 0);
  const getTotalLent = () => lenderPositions.reduce((sum, pos) => sum + pos.amount, 0);

  return (
    <LoanContext.Provider
      value={{
        loans,
        lenderPositions,
        loading,
        createLoan,
        repayLoan,
        contributeToPool,
        getActiveLoans,
        getTotalBorrowed,
        getTotalCollateral,
        getTotalLent,
      }}
    >
      {children}
    </LoanContext.Provider>
  );
}