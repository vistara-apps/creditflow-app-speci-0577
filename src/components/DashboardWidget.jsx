import React from 'react';
import { motion } from 'framer-motion';

export function DashboardWidget({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  variant = 'default',
  trend,
  className = '' 
}) {
  const variants = {
    'loan-status': 'border-l-4 border-l-primary',
    'credit-tier': 'border-l-4 border-l-accent',
    'borrow-limit': 'border-l-4 border-l-green-400',
    default: '',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card p-6 ${variants[variant]} ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className={`text-xs mt-2 ${trend.positive ? 'text-green-400' : 'text-red-400'}`}>
              {trend.value}
            </div>
          )}
        </div>
        {Icon && (
          <div className="ml-4">
            <Icon className="w-8 h-8 text-muted-foreground" />
          </div>
        )}
      </div>
    </motion.div>
  );
}