import React, { useState } from 'react';
import { Calculator, DollarSign, Percent, Pill } from 'lucide-react';
import MatrixRain from './components/MatrixRain';
import { FinancialMetrics } from './components/FinancialMetrics';

function App() {
  const [targetAmount, setTargetAmount] = useState<number>(100000);
  const [years, setYears] = useState<number>(10);
  const [monthlyIncome, setMonthlyIncome] = useState<number>(5000);
  const [riskTolerance, setRiskTolerance] = useState<number>(50);

  const calculateInvestments = (amount: number, years: number, riskTolerance: number) => {
    const baseScenarios = [
      { rate: 0.08, label: 'Blue Pill (8%)', description: 'Stay in the comfort zone' },
      { rate: 0.12, label: 'Red Pill (12%)', description: 'See how deep the rabbit hole goes' },
      { rate: 0.15, label: 'Neo Mode (15%)', description: 'You are The One' }
    ];

    // Adjust rates based on risk tolerance
    const riskAdjustment = (riskTolerance - 50) / 100;
    const scenarios = baseScenarios.map(scenario => ({
      ...scenario,
      rate: Math.max(0.05, scenario.rate + (riskAdjustment * 0.05))
    }));

    return scenarios.map(scenario => {
      const r = scenario.rate / 12;
      const n = years * 12;
      const monthlyPayment = (amount) / ((Math.pow(1 + r, n) - 1) / r);
      
      return {
        ...scenario,
        monthlyAmount: monthlyPayment,
        yearlyAmount: monthlyPayment * 12,
        totalReturn: (monthlyPayment * n) - amount,
        rate: scenario.rate
      };
    });
  };

  const scenarios = calculateInvestments(targetAmount, years, riskTolerance);

  return (
    <div className="min-h-screen matrix-bg text-green-400 p-6">
      <MatrixRain />
      <div className="max-w-4xl mx-auto relative">
        <div className="matrix-card rounded-2xl shadow-xl p-8 mb-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold matrix-glow mb-4">Escape the Matrix</h1>
            <p className="text-green-400 italic">
              "What if I told you... financial freedom was possible?"
            </p>
          </div>

          <FinancialMetrics
            targetAmount={targetAmount}
            monthlyIncome={monthlyIncome}
            years={years}
          />

          <div className="space-y-6 mb-8">
            <div>
              <label className="block text-sm font-medium text-green-400 mb-2">
                Target Freedom Amount
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400 w-5 h-5" />
                <input
                  type="number"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(Math.max(0, Number(e.target.value)))}
                  className="matrix-input pl-10 w-full p-3 rounded-lg focus:outline-none"
                  placeholder="Enter target amount"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-green-400 mb-2">
                Time in the Matrix (Years): {years}
              </label>
              <input
                type="range"
                min="1"
                max="30"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="matrix-slider w-full"
              />
              <div className="flex justify-between text-xs text-green-400 mt-1">
                <span>1 year</span>
                <span>30 years</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-green-400 mb-2">
                Current System Income (Monthly)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-green-400 w-5 h-5" />
                <input
                  type="number"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value)))}
                  className="matrix-input pl-10 w-full p-3 rounded-lg focus:outline-none"
                  placeholder="Enter monthly income"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-green-400 mb-2">
                Risk Tolerance: {riskTolerance}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={riskTolerance}
                onChange={(e) => setRiskTolerance(Number(e.target.value))}
                className="matrix-slider w-full"
              />
              <div className="flex justify-between text-xs text-green-400 mt-1">
                <span>Conservative</span>
                <span>Aggressive</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {scenarios.map((scenario, index) => {
              const monthlyPercentage = (scenario.monthlyAmount / monthlyIncome) * 100;
              
              return (
                <div
                  key={index}
                  className="matrix-card rounded-xl p-6 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Pill className={`w-5 h-5 ${index === 0 ? 'text-blue-400' : index === 1 ? 'text-red-500' : 'text-yellow-400'}`} />
                    <h3 className="font-semibold text-green-400 matrix-glow">{scenario.label}</h3>
                  </div>
                  
                  <p className="text-xs text-green-500 mb-4 italic">{scenario.description}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-green-400">Monthly Upload Required</p>
                      <p className="text-2xl font-bold text-green-400 matrix-glow">
                        ${Math.round(scenario.monthlyAmount).toLocaleString()}
                      </p>
                      {monthlyIncome > 0 && (
                        <p className="text-sm text-green-500">
                          ({monthlyPercentage.toFixed(1)}% of system income)
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <p className="text-sm text-green-400">Yearly Program Requirement</p>
                      <p className="text-xl font-semibold text-green-400">
                        ${Math.round(scenario.yearlyAmount).toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-green-400">Expected Return Rate</p>
                      <p className="text-lg font-semibold text-green-400">
                        {(scenario.rate * 100).toFixed(1)}%
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-green-400">Total Returns</p>
                      <p className="text-lg font-semibold text-green-400">
                        ${Math.round(scenario.totalReturn).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center text-green-500 text-sm space-y-2">
          <p className="matrix-glow">"Free your mind... and your finances will follow."</p>
          <p className="text-xs opacity-50">Remember: There is no spoon, only compound interest.</p>
        </div>
      </div>
    </div>
  );
}

export default App;