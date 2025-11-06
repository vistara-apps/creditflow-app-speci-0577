import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Shield, AlertTriangle, Target } from 'lucide-react';
import { useLoanContext } from '../contexts/LoanContext';

const poolData = {
  pool_a: {
    id: 'pool_a',
    name: 'Tier A Pool',
    description: 'Low-risk borrowers with excellent credit scores',
    riskLevel: 'Low',
    apy: '6.5%',
    totalLiquidity: '$2,450,000',
    activeLoans: 156,
    icon: Shield,
    color: 'text-green-400',
    bgColor: 'bg-green-400/10',
    borderColor: 'border-green-400/20',
  },
  pool_b: {
    id: 'pool_b',
    name: 'Tier B Pool',
    description: 'Medium-risk borrowers with good credit scores',
    riskLevel: 'Medium',
    apy: '8.5%',
    totalLiquidity: '$1,850,000',
    activeLoans: 89,
    icon: Target,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-400/10',
    borderColor: 'border-yellow-400/20',
  },
  pool_c: {
    id: 'pool_c',
    name: 'Tier C Pool',
    description: 'Higher-risk borrowers with fair credit scores',
    riskLevel: 'High',
    apy: '10.5%',
    totalLiquidity: '$980,000',
    activeLoans: 34,
    icon: AlertTriangle,
    color: 'text-red-400',
    bgColor: 'bg-red-400/10',
    borderColor: 'border-red-400/20',
  },
};

export function LenderPoolCard({ poolId, variant = 'contribute' }) {
  const { contributeToPool, loading } = useLoanContext();
  const [amount, setAmount] = useState('');
  const [showContributeForm, setShowContributeForm] = useState(false);
  const [success, setSuccess] = useState(false);

  const pool = poolData[poolId];
  if (!pool) return null;

  const Icon = pool.icon;

  const handleContribute = async (e) => {
    e.preventDefault();
    if (!amount) return;

    try {
      await contributeToPool(poolId, amount);
      setSuccess(true);
      setAmount('');
      setShowContributeForm(false);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Pool contribution failed:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card p-6 ${pool.borderColor} border hover:shadow-lg transition-shadow duration-200`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-3 rounded-lg ${pool.bgColor}`}>
            <Icon className={`w-6 h-6 ${pool.color}`} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{pool.name}</h3>
            <p className="text-sm text-muted-foreground">{pool.description}</p>
          </div>
        </div>
        <div className={`px-2 py-1 rounded text-xs font-medium ${pool.bgColor} ${pool.color}`}>
          {pool.riskLevel} Risk
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">APY</span>
          </div>
          <p className={`text-xl font-bold ${pool.color}`}>{pool.apy}</p>
        </div>
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <DollarSign className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Liquidity</span>
          </div>
          <p className="text-xl font-bold text-foreground">{pool.totalLiquidity}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6 p-3 bg-surface/50 rounded-lg">
        <div className="flex items-center space-x-2">
          <Users className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Active Loans</span>
        </div>
        <span className="text-sm font-medium text-foreground">{pool.activeLoans}</span>
      </div>

      {success && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-4 p-3 bg-green-400/10 border border-green-400/20 rounded-lg text-center"
        >
          <p className="text-sm text-green-400 font-medium">
            Successfully contributed to {pool.name}!
          </p>
        </motion.div>
      )}

      {showContributeForm ? (
        <form onSubmit={handleContribute} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Contribution Amount (USDC)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="1000"
              className="input w-full"
              min="1"
              step="0.01"
              required
            />
          </div>
          <div className="flex space-x-3">
            <button
              type="submit"
              disabled={loading || !amount}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : 'Contribute'}
            </button>
            <button
              type="button"
              onClick={() => setShowContributeForm(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setShowContributeForm(true)}
          className="btn-primary w-full"
        >
          Contribute to Pool
        </button>
      )}
    </motion.div>
  );
}