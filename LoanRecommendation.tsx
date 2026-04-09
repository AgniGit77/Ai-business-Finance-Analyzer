import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, Info, Calculator, CheckCircle2 } from 'lucide-react';
import { LoanOption, FinanceAnalysis } from '../types';
import { calculateEMI, cn } from '../lib/utils';

const MOCK_LOANS: LoanOption[] = [
  { bankName: 'Standard Bank', interestRate: 8.5, maxTenure: 60 },
  { bankName: 'Global Finance', interestRate: 9.2, maxTenure: 48 },
  { bankName: 'Startup Credit Union', interestRate: 7.9, maxTenure: 36 },
  { bankName: 'Venture Capital Bank', interestRate: 10.5, maxTenure: 72 },
];

interface Props {
  gap: number;
  onSelect: (loan: FinanceAnalysis['selectedLoan']) => void;
}

export const LoanRecommendation: React.FC<Props> = ({ gap, onSelect }) => {
  const [selectedBank, setSelectedBank] = useState<string | null>(null);
  const [tenure, setTenure] = useState(24);

  const handleSelect = (loan: LoanOption) => {
    const emi = calculateEMI(gap, loan.interestRate, tenure);
    const totalRepayment = emi * tenure;
    const totalInterest = totalRepayment - gap;

    onSelect({
      bankName: loan.bankName,
      interestRate: loan.interestRate,
      tenure,
      emi,
      totalRepayment,
      totalInterest,
    });
    setSelectedBank(loan.bankName);
  };

  if (gap <= 0) return null;

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
      <div className="flex items-center gap-2 mb-8">
        <div className="p-2 bg-purple-50 rounded-lg">
          <Landmark className="w-5 h-5 text-purple-600" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Loan Recommendations</h2>
      </div>

      <div className="mb-8 p-6 bg-slate-50 rounded-3xl border border-slate-100">
        <div className="flex justify-between items-center mb-4">
          <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Repayment Period</label>
          <span className="px-3 py-1 bg-purple-600 text-white text-sm font-black rounded-full shadow-lg shadow-purple-500/20">
            {tenure} Months
          </span>
        </div>
        <input
          type="range"
          min="6"
          max="72"
          step="6"
          value={tenure}
          onChange={(e) => setTenure(parseInt(e.target.value))}
          className="w-full h-3 bg-slate-200 rounded-full appearance-none cursor-pointer accent-purple-600"
        />
        <div className="flex justify-between mt-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <span>Short Term</span>
          <span>Long Term</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_LOANS.map((loan, index) => {
          const emi = calculateEMI(gap, loan.interestRate, tenure);
          const isSelected = selectedBank === loan.bankName;

          return (
            <motion.button
              key={loan.bankName}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleSelect(loan)}
              className={cn(
                "p-5 rounded-3xl border text-left transition-all group relative overflow-hidden",
                isSelected 
                  ? "bg-purple-50 border-purple-300 ring-4 ring-purple-500/5" 
                  : "bg-white border-slate-100 hover:border-purple-200 hover:bg-slate-50/50"
              )}
            >
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                  <h3 className="font-black text-slate-900 text-lg">{loan.bankName}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[10px] font-black text-purple-600 uppercase tracking-widest">Fixed Rate</span>
                  </div>
                </div>
                <span className="px-3 py-1 bg-white border border-purple-100 text-purple-700 text-xs font-black rounded-full">
                  {loan.interestRate}% APR
                </span>
              </div>
              
              <div className="space-y-3 relative z-10">
                <div className="flex justify-between items-end">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Monthly EMI</span>
                  <span className="text-2xl font-black text-slate-900">${Math.round(emi).toLocaleString()}</span>
                </div>
                <div className="h-px bg-slate-100" />
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Total Interest</span>
                  <span className="text-slate-600 font-bold">${Math.round(emi * tenure - gap).toLocaleString()}</span>
                </div>
              </div>
              
              <div className={cn(
                "mt-6 flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-black transition-all relative z-10",
                isSelected ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "bg-slate-100 text-slate-500 group-hover:bg-purple-100 group-hover:text-purple-700"
              )}>
                {isSelected ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Selected Plan
                  </>
                ) : 'Select this Plan'}
              </div>

              {isSelected && (
                <motion.div 
                  layoutId="active-bg"
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent pointer-events-none"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
