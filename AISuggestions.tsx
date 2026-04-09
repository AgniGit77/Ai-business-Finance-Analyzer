import React from 'react';
import { Sparkles, AlertCircle, TrendingDown, Zap } from 'lucide-react';
import { AISuggestion } from '../types';
import { cn } from '../lib/utils';

interface Props {
  suggestions: AISuggestion[];
  loading: boolean;
  onRefresh: () => void;
}

export const AISuggestions: React.FC<Props> = ({ suggestions, loading, onRefresh }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-amber-50 rounded-lg">
            <Sparkles className="w-5 h-5 text-amber-600" />
          </div>
          <h2 className="text-xl font-semibold text-slate-900">AI Smart Suggestions</h2>
        </div>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="text-xs font-bold text-blue-600 hover:text-blue-700 disabled:opacity-50 uppercase tracking-wider"
        >
          {loading ? 'Analyzing...' : 'Refresh Analysis'}
        </button>
      </div>

      <div className="space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 bg-slate-50 rounded-2xl animate-pulse" />
          ))
        ) : suggestions.length > 0 ? (
          suggestions.map((suggestion, index) => (
            <div 
              key={index} 
              className={cn(
                "p-4 rounded-2xl border flex gap-4 items-start",
                suggestion.impact === 'high' ? "bg-red-50/30 border-red-100" :
                suggestion.impact === 'medium' ? "bg-amber-50/30 border-amber-100" :
                "bg-blue-50/30 border-blue-100"
              )}
            >
              <div className={cn(
                "p-2 rounded-xl shrink-0",
                suggestion.impact === 'high' ? "bg-red-100 text-red-600" :
                suggestion.impact === 'medium' ? "bg-amber-100 text-amber-600" :
                "bg-blue-100 text-blue-600"
              )}>
                {suggestion.impact === 'high' ? <AlertCircle className="w-5 h-5" /> :
                 suggestion.impact === 'medium' ? <TrendingDown className="w-5 h-5" /> :
                 <Zap className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-1">{suggestion.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{suggestion.advice}</p>
                <span className={cn(
                  "inline-block mt-2 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded",
                  suggestion.impact === 'high' ? "bg-red-100 text-red-700" :
                  suggestion.impact === 'medium' ? "bg-amber-100 text-amber-700" :
                  "bg-blue-100 text-blue-700"
                )}>
                  {suggestion.impact} Impact
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-400 font-medium">Add your business costs to get AI insights</p>
          </div>
        )}
      </div>
    </div>
  );
};
