import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Bike, Cpu, ShoppingBag, ChevronRight, Dumbbell, Shirt, Utensils } from 'lucide-react';
import { BUSINESS_TEMPLATES } from '../constants';
import { BusinessTemplate } from '../types';
import { cn } from '../lib/utils';

const ICON_MAP: Record<string, any> = {
  Coffee,
  Bike,
  Cpu,
  ShoppingBag,
  Dumbbell,
  Shirt,
  Utensils,
};

interface Props {
  onSelect: (template: BusinessTemplate) => void;
}

export const BusinessTemplates: React.FC<Props> = ({ onSelect }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Start with a Template</h2>
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">Quick Start</span>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {BUSINESS_TEMPLATES.map((template, index) => {
          const Icon = ICON_MAP[template.icon] || Coffee;
          
          return (
            <motion.button
              key={template.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelect(template)}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10"
            >
              <div className="flex items-start gap-4 relative z-10">
                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-blue-50 transition-colors">
                  <Icon className="w-6 h-6 text-slate-600 group-hover:text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{template.name}</h3>
                  <p className="text-xs text-slate-500 line-clamp-1 mt-1">{template.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </div>
              
              {/* Image Preview on Hover */}
              <div className="absolute top-0 right-0 w-32 h-full opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none">
                <img 
                  src={template.image} 
                  alt="" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
