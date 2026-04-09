import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, DollarSign } from 'lucide-react';
import { BusinessCost } from '../types';
import { cn } from '../lib/utils';

interface Props {
  costs: BusinessCost[];
  onUpdate: (costs: BusinessCost[]) => void;
}

export const BusinessCostCalculator: React.FC<Props> = ({ costs, onUpdate }) => {
  const [newCategory, setNewCategory] = useState('');
  const [newAmount, setNewAmount] = useState('');

  const addCost = () => {
    if (!newCategory || !newAmount) return;
    onUpdate([...costs, { id: crypto.randomUUID(), category: newCategory, amount: parseFloat(newAmount) }]);
    setNewCategory('');
    setNewAmount('');
  };

  const removeCost = (id: string) => {
    onUpdate(costs.filter(c => c.id !== id));
  };

  const total = costs.reduce((sum, c) => sum + c.amount, 0);

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-blue-50 rounded-lg">
          <DollarSign className="w-5 h-5 text-blue-600" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Startup Cost Calculator</h2>
      </div>

      <div className="space-y-3 mb-6">
        <AnimatePresence mode="popLayout">
          {costs.map((cost) => (
            <motion.div 
              key={cost.id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: -20 }}
              className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-md transition-all"
            >
              <span className="font-semibold text-slate-700">{cost.category}</span>
              <div className="flex items-center gap-4">
                <span className="text-slate-900 font-bold text-lg">${cost.amount.toLocaleString()}</span>
                <button
                  onClick={() => removeCost(cost.id)}
                  className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr,120px,auto] gap-3 p-2 bg-slate-50 rounded-2xl border border-slate-100">
        <input
          type="text"
          placeholder="Category (e.g. Rent)"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
        />
        <input
          type="number"
          placeholder="Amount"
          value={newAmount}
          onChange={(e) => setNewAmount(e.target.value)}
          className="px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-bold"
        />
        <button
          onClick={addCost}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 active:scale-95 transition-all font-bold shadow-lg shadow-blue-500/20"
        >
          <Plus className="w-5 h-5" />
          Add
        </button>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
        <span className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Total Required Capital</span>
        <motion.span 
          key={total}
          initial={{ scale: 1.1, color: '#2563eb' }}
          animate={{ scale: 1, color: '#0f172a' }}
          className="text-4xl font-black text-slate-900"
        >
          ${total.toLocaleString()}
        </motion.span>
      </div>
    </div>
  );
};
