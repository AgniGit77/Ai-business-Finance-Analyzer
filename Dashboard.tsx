import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { LayoutDashboard, TrendingUp, PieChart as PieIcon } from 'lucide-react';
import { BusinessCost, FinanceAnalysis } from '../types';

interface Props {
  costs: BusinessCost[];
  analysis: FinanceAnalysis;
}

const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4'];

export const Dashboard: React.FC<Props> = ({ costs, analysis }) => {
  const pieData = costs.map(c => ({ name: c.category, value: c.amount }));
  
  const barData = [
    { name: 'Required', amount: analysis.totalRequired },
    { name: 'Available', amount: analysis.availableCapital },
    { name: 'Gap', amount: analysis.gap },
  ];

  if (costs.length === 0) return null;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <div className="flex items-center gap-2 mb-8">
        <div className="p-2 bg-slate-900 rounded-lg">
          <LayoutDashboard className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900">Financial Dashboard</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cost Distribution */}
        <div className="h-[300px] flex flex-col">
          <div className="flex items-center gap-2 mb-4 text-sm font-bold text-slate-400 uppercase tracking-wider">
            <PieIcon className="w-4 h-4" />
            Cost Distribution
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Funding Status */}
        <div className="h-[300px] flex flex-col">
          <div className="flex items-center gap-2 mb-4 text-sm font-bold text-slate-400 uppercase tracking-wider">
            <TrendingUp className="w-4 h-4" />
            Funding Status
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 2 ? '#f97316' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {analysis.selectedLoan && (
        <div className="mt-8 p-6 bg-slate-900 rounded-3xl text-white">
          <h3 className="text-lg font-bold mb-4">Repayment Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <span className="block text-xs text-slate-400 uppercase font-bold mb-1">Monthly EMI</span>
              <span className="text-2xl font-bold">${Math.round(analysis.selectedLoan.emi).toLocaleString()}</span>
            </div>
            <div>
              <span className="block text-xs text-slate-400 uppercase font-bold mb-1">Total Interest</span>
              <span className="text-2xl font-bold text-orange-400">${Math.round(analysis.selectedLoan.totalInterest).toLocaleString()}</span>
            </div>
            <div>
              <span className="block text-xs text-slate-400 uppercase font-bold mb-1">Total Repayment</span>
              <span className="text-2xl font-bold text-emerald-400">${Math.round(analysis.selectedLoan.totalRepayment).toLocaleString()}</span>
            </div>
            <div>
              <span className="block text-xs text-slate-400 uppercase font-bold mb-1">Tenure</span>
              <span className="text-2xl font-bold">{analysis.selectedLoan.tenure} Months</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
