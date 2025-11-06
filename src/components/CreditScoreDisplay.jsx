import React from 'react';
import { Shield, TrendingUp, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export function CreditScoreDisplay({ creditData, variant = 'default' }) {
  if (!creditData) return null;

  const { creditScoreTier, creditScore, riskProfile, maxLoanToValue } = creditData;

  const tierConfig = {
    A: {
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
      borderColor: 'border-green-400/20',
      icon: Shield,
      gradient: 'from-green-400 to-emerald-500',
    },
    B: {
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10',
      borderColor: 'border-yellow-400/20',
      icon: TrendingUp,
      gradient: 'from-yellow-400 to-orange-500',
    },
    C: {
      color: 'text-red-400',
      bgColor: 'bg-red-400/10',
      borderColor: 'border-red-400/20',
      icon: AlertTriangle,
      gradient: 'from-red-400 to-pink-500',
    },
  };

  const config = tierConfig[creditScoreTier];
  const Icon = config.icon;

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full ${config.bgColor} ${config.borderColor} border`}>
        <Icon className={`w-4 h-4 ${config.color}`} />
        <span className={`text-sm font-medium ${config.color}`}>
          Tier {creditScoreTier}
        </span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`card p-6 ${config.borderColor} border-2`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-lg ${config.bgColor}`}>
            <Icon className={`w-6 h-6 ${config.color}`} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Credit Score</h3>
            <p className="text-sm text-muted-foreground">{riskProfile}</p>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-3xl font-bold bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent`}>
            {creditScore}
          </div>
          <div className={`text-sm font-medium ${config.color}`}>
            Tier {creditScoreTier}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border">
        <div>
          <p className="text-sm text-muted-foreground">Max Loan-to-Value</p>
          <p className="text-lg font-semibold text-foreground">
            {Math.round(maxLoanToValue * 100)}%
          </p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Interest Rate</p>
          <p className="text-lg font-semibold text-foreground">
            {creditData.interestRate}% APR
          </p>
        </div>
      </div>
    </motion.div>
  );
}