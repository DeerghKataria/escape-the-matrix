import React from 'react';
import { TrendingUp, DollarSign, Clock, Target } from 'lucide-react';

interface Props {
  targetAmount: number;
  monthlyIncome: number;
  years: number;
}

export const FinancialMetrics: React.FC<Props> = ({ targetAmount, monthlyIncome, years }) => {
  const calculateTimeToFreedom = () => {
    const annualIncome = monthlyIncome * 12;
    const savingsRate = 0.5; // Assuming 50% savings rate
    const annualSavings = annualIncome * savingsRate;
    const yearsToFreedom = targetAmount / annualSavings;
    return Math.round(yearsToFreedom);
  };

  const metrics = [
    {
      icon: <Target className="w-5 h-5 text-green-400" />,
      label: "Freedom Score",
      value: `${Math.min(100, Math.round((monthlyIncome * 12 * years) / targetAmount * 100))}%`,
      description: "Progress towards your freedom target"
    },
    {
      icon: <Clock className="w-5 h-5 text-green-400" />,
      label: "Estimated Freedom Date",
      value: `${calculateTimeToFreedom()} years`,
      description: "At current income and 50% savings rate"
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-green-400" />,
      label: "Monthly Power",
      value: `${((monthlyIncome / targetAmount) * 100).toFixed(1)}%`,
      description: "Your monthly income as % of target"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      {metrics.map((metric, index) => (
        <div key={index} className="matrix-card p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            {metric.icon}
            <h3 className="text-sm font-medium text-green-400">{metric.label}</h3>
          </div>
          <p className="text-2xl font-bold matrix-glow mb-1">{metric.value}</p>
          <p className="text-xs text-green-500">{metric.description}</p>
        </div>
      ))}
    </div>
  );
};