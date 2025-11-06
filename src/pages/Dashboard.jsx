import React from 'react';
import { useAccount } from 'wagmi';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, PiggyBank, CreditCard, RefreshCw } from 'lucide-react';
import { CreditScoreDisplay } from '../components/CreditScoreDisplay';
import { DashboardWidget } from '../components/DashboardWidget';
import { useCreditContext } from '../contexts/CreditContext';
import { useLoanContext } from '../contexts/LoanContext';

export function Dashboard() {
  const { isConnected } = useAccount();
  const { creditData, loading: creditLoading, refreshCreditScore } = useCreditContext();
  const { loans, lenderPositions, getTotalBorrowed, getTotalCollateral, getTotalLent } = useLoanContext();

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Welcome to CreditFlow
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Unlock undercollateralized loans with your on-chain reputation on Monad.
          </p>
          <p className="text-muted-foreground">
            Connect your wallet to get started with credit assessment and lending.
          </p>
        </motion.div>
      </div>
    );
  }

  if (creditLoading) {
    return (
      <div className="text-center py-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-md mx-auto"
        >
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
            <RefreshCw className="w-8 h-8 text-primary animate-spin" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Assessing Your Credit Score
          </h2>
          <p className="text-muted-foreground">
            Analyzing your on-chain reputation and transaction history...
          </p>
        </motion.div>
      </div>
    );
  }

  const activeLoans = loans.filter(loan => loan.status === 'active');
  const totalBorrowed = getTotalBorrowed();
  const totalCollateral = getTotalCollateral();
  const totalLent = getTotalLent();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Manage your loans and lending positions
          </p>
        </div>
        <button
          onClick={refreshCreditScore}
          className="btn-secondary mt-4 sm:mt-0 flex items-center space-x-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh Credit Score</span>
        </button>
      </div>

      {/* Credit Score Section */}
      {creditData && (
        <CreditScoreDisplay creditData={creditData} />
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardWidget
          title="Active Loans"
          value={activeLoans.length}
          subtitle={`${totalBorrowed.toFixed(2)} USDC borrowed`}
          icon={CreditCard}
          variant="loan-status"
        />
        <DashboardWidget
          title="Total Collateral"
          value={`${totalCollateral.toFixed(2)} USDC`}
          subtitle="Locked as collateral"
          icon={DollarSign}
          variant="borrow-limit"
        />
        <DashboardWidget
          title="Lending Positions"
          value={lenderPositions.length}
          subtitle={`${totalLent.toFixed(2)} USDC contributed`}
          icon={PiggyBank}
          variant="credit-tier"
        />
        <DashboardWidget
          title="Available to Borrow"
          value={creditData ? `${(100 * creditData.maxLoanToValue - totalBorrowed).toFixed(2)} USDC` : '0 USDC'}
          subtitle="Based on credit tier"
          icon={TrendingUp}
        />
      </div>

      {/* Active Loans */}
      {activeLoans.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Active Loans</h2>
          <div className="space-y-4">
            {activeLoans.map((loan) => (
              <motion.div
                key={loan.loanId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-muted-foreground">Loan ID:</span>
                      <span className="text-sm text-foreground font-mono">{loan.loanId}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Borrowed:</span>
                        <span className="text-foreground font-medium ml-2">{loan.borrowedAmount} USDC</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Collateral:</span>
                        <span className="text-foreground font-medium ml-2">{loan.collateralAmount} USDC</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 sm:mt-0 text-right">
                    <p className="text-sm text-muted-foreground">Due Date</p>
                    <p className="text-sm font-medium text-foreground">
                      {new Date(loan.repaymentDeadline).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Lending Positions */}
      {lenderPositions.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Lending Positions</h2>
          <div className="space-y-4">
            {lenderPositions.map((position) => (
              <motion.div
                key={position.positionId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-muted-foreground">Pool:</span>
                      <span className="text-sm text-foreground font-medium">
                        {position.poolId === 'pool_a' ? 'Tier A Pool' : 
                         position.poolId === 'pool_b' ? 'Tier B Pool' : 'Tier C Pool'}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Amount:</span>
                      <span className="text-foreground font-medium ml-2">{position.amount} USDC</span>
                    </div>
                  </div>
                  <div className="mt-4 sm:mt-0 text-right">
                    <p className="text-sm text-muted-foreground">Est. APY</p>
                    <p className="text-lg font-bold text-green-400">{position.estimatedAPY}%</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}