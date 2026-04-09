import React from 'react';
import { motion } from 'motion/react';
import { Wallet, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface Props {
  totalRequired: number;
  availableCapital: number;
  onAvailableChange: (val: number) => void;
}

export const BudgetGapAnalyzer: React.FC<Props> = ({ totalRequired, availableCapital, onAvailableChange }) => {
  const gap = Math.max(0, totalRequired - availableCapital);
  const percentage = totalRequired > 0 ? (availableCapital / totalRequired) * 100 : 0;

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-emerald-50 rounded-lg">
          <Wallet className="w-5 h-5 text-emerald-600" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Budget Gap Analyzer</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest mb-3">Current Available Capital</label>
          <div className="relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl group-focus-within:text-emerald-500 transition-colors">$</span>
            <input
              type="number"
              value={availableCapital || ''}
              onChange={(e) => onAvailableChange(parseFloat(e.target.value) || 0)}
              className="w-full pl-10 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all text-2xl font-black text-slate-900"
              placeholder="0"
            />
          </div>
        </div>

        <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Funding Progress</span>
            <motion.span 
              key={percentage}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="text-sm font-black text-slate-900"
            >
              {Math.min(100, Math.round(percentage))}%
            </motion.span>
          </div>
          <div className="h-4 bg-slate-200 rounded-full overflow-hidden p-1">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, percentage)}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={cn(
                "h-full rounded-full shadow-sm",
                percentage >= 100 ? "bg-gradient-to-r from-emerald-400 to-emerald-600" : "bg-gradient-to-r from-blue-400 to-blue-600"
              )}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 bg-blue-50/50 rounded-3xl border border-blue-100">
            <span className="block text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Total Required</span>
            <span className="text-2xl font-black text-slate-900">${totalRequired.toLocaleString()}</span>
          </div>
          <motion.div 
            animate={{ 
              backgroundColor: gap > 0 ? "rgba(255, 247, 237, 0.5)" : "rgba(236, 253, 245, 0.5)",
              borderColor: gap > 0 ? "rgba(255, 237, 213, 1)" : "rgba(209, 250, 229, 1)"
            }}
            className="p-5 rounded-3xl border"
          >
            <span className={cn(
              "block text-[10px] font-black uppercase tracking-widest mb-1",
              gap > 0 ? "text-orange-600" : "text-emerald-600"
            )}>
              {gap > 0 ? 'Funding Gap' : 'Fully Funded'}
            </span>
            <span className="text-2xl font-black text-slate-900">${gap.toLocaleString()}</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
