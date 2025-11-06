import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, AlertCircle, CheckCircle } from 'lucide-react';
import { useCreditContext } from '../contexts/CreditContext';
import { useLoanContext } from '../contexts/LoanContext';

export function LoanForm({ variant = 'borrow' }) {
  const { creditData } = useCreditContext();
  const { createLoan, loading } = useLoanContext();
  const [collateralAmount, setCollateralAmount] = useState('');
  const [borrowAmount, setBorrowAmount] = useState('');
  const [success, setSuccess] = useState(false);

  const maxBorrowAmount = collateralAmount && creditData 
    ? (parseFloat(collateralAmount) * creditData.maxLoanToValue).toFixed(2)
    : '0';

  const handleCollateralChange = (value) => {
    setCollateralAmount(value);
    if (value && creditData) {
      const maxBorrow = parseFloat(value) * creditData.maxLoanToValue;
      setBorrowAmount(maxBorrow.toFixed(2));
    } else {
      setBorrowAmount('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!creditData || !collateralAmount || !borrowAmount) return;

    try {
      await createLoan(collateralAmount, borrowAmount, creditData.creditScoreTier);
      setSuccess(true);
      setCollateralAmount('');
      setBorrowAmount('');
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Loan creation failed:', error);
    }
  };

  if (!creditData) {
    return (
      <div className="card p-6 text-center">
        <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Credit Assessment Required
        </h3>
        <p className="text-muted-foreground">
          Please connect your wallet to assess your credit score and borrowing capacity.
        </p>
      </div>
    );
  }

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card p-6 text-center border-green-400/20 border-2"
      >
        <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Loan Created Successfully!
        </h3>
        <p className="text-muted-foreground">
          Your loan has been processed and funds have been transferred to your wallet.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card p-6"
    >
      <div className="flex items-center space-x-3 mb-6">
        <Calculator className="w-6 h-6 text-primary" />
        <h3 className="text-xl font-semibold text-foreground">
          {variant === 'borrow' ? 'Create Loan' : 'Repay Loan'}
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Collateral Amount (USDC)
          </label>
          <input
            type="number"
            value={collateralAmount}
            onChange={(e) => handleCollateralChange(e.target.value)}
            placeholder="100"
            className="input w-full"
            min="1"
            step="0.01"
            required
          />
          <p className="text-xs text-muted-foreground mt-1">
            Minimum collateral: 1 USDC
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Borrow Amount (USDC)
          </label>
          <input
            type="number"
            value={borrowAmount}
            onChange={(e) => setBorrowAmount(e.target.value)}
            placeholder="140"
            className="input w-full"
            max={maxBorrowAmount}
            step="0.01"
            required
          />
          <p className="text-xs text-muted-foreground mt-1">
            Maximum borrowable: {maxBorrowAmount} USDC (Tier {creditData.creditScoreTier})
          </p>
        </div>

        <div className="bg-surface/50 rounded-lg p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Interest Rate:</span>
            <span className="text-foreground font-medium">{creditData.interestRate}% APR</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Loan Term:</span>
            <span className="text-foreground font-medium">30 days</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Repayment:</span>
            <span className="text-foreground font-medium">
              {borrowAmount ? (parseFloat(borrowAmount) * (1 + creditData.interestRate / 100 / 12)).toFixed(2) : '0'} USDC
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !collateralAmount || !borrowAmount}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Processing...' : 'Create Loan'}
        </button>
      </form>
    </motion.div>
  );
}