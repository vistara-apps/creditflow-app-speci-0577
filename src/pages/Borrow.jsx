import React from 'react';
import { useAccount } from 'wagmi';
import { motion } from 'framer-motion';
import { TrendingUp, Info } from 'lucide-react';
import { LoanForm } from '../components/LoanForm';
import { CreditScoreDisplay } from '../components/CreditScoreDisplay';
import { useCreditContext } from '../contexts/CreditContext';

export function Borrow() {
  const { isConnected } = useAccount();
  const { creditData } = useCreditContext();

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <TrendingUp className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Borrow Funds
          </h1>
          <p className="text-muted-foreground">
            Connect your wallet to access undercollateralized lending based on your credit score.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Borrow Funds</h1>
        <p className="text-muted-foreground mt-1">
          Access undercollateralized loans based on your on-chain reputation
        </p>
      </div>

      {/* Info Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6 bg-primary/5 border-primary/20"
      >
        <div className="flex items-start space-x-3">
          <Info className="w-6 h-6 text-primary mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              How Undercollateralized Lending Works
            </h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Your credit score determines your maximum loan-to-value ratio</li>
              <li>• Tier A borrowers can borrow up to 140% of their collateral</li>
              <li>• Interest rates are based on your credit tier and risk profile</li>
              <li>• All loans have a 30-day repayment term</li>
            </ul>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Credit Score Display */}
        <div>
          {creditData ? (
            <CreditScoreDisplay creditData={creditData} />
          ) : (
            <div className="card p-6 text-center">
              <div className="w-12 h-12 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Credit Assessment in Progress
              </h3>
              <p className="text-muted-foreground">
                Please wait while we analyze your on-chain reputation...
              </p>
            </div>
          )}
        </div>

        {/* Loan Form */}
        <div>
          <LoanForm variant="borrow" />
        </div>
      </div>

      {/* Loan Terms */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Loan Terms by Credit Tier</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 text-muted-foreground">Credit Tier</th>
                <th className="text-left py-3 text-muted-foreground">Max LTV</th>
                <th className="text-left py-3 text-muted-foreground">Interest Rate</th>
                <th className="text-left py-3 text-muted-foreground">Risk Level</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-3 text-green-400 font-medium">Tier A</td>
                <td className="py-3 text-foreground">140%</td>
                <td className="py-3 text-foreground">5.5% APR</td>
                <td className="py-3 text-green-400">Low Risk</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-3 text-yellow-400 font-medium">Tier B</td>
                <td className="py-3 text-foreground">120%</td>
                <td className="py-3 text-foreground">7.5% APR</td>
                <td className="py-3 text-yellow-400">Medium Risk</td>
              </tr>
              <tr>
                <td className="py-3 text-red-400 font-medium">Tier C</td>
                <td className="py-3 text-foreground">110%</td>
                <td className="py-3 text-foreground">9.5% APR</td>
                <td className="py-3 text-red-400">High Risk</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}