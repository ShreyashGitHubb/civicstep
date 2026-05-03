import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Circle, ExternalLink, Calendar } from 'lucide-react';
import { TimelineStep } from '../types';

interface TimelineWidgetProps {
  steps: TimelineStep[];
}

export const TimelineWidget: React.FC<TimelineWidgetProps> = ({ steps }) => {
  const completedCount = steps.filter(s => s.status === 'completed').length;
  const progress = Math.round((completedCount / steps.length) * 100);

  return (
    <div className="space-y-8 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-slate-800">Your Election Journey</h2>
        <div className="flex items-center gap-3">
          <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-emerald-500"
            />
          </div>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
            {progress}% COMPLETE
          </span>
        </div>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-200" />

        <div className="space-y-10">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-12"
            >
              <div className="absolute left-0 top-1 p-1 bg-white ring-8 ring-white">
                {step.status === 'completed' ? (
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                ) : step.status === 'todo' ? (
                  <Circle className="w-8 h-8 text-indigo-600 fill-indigo-50 ring-4 ring-indigo-50" />
                ) : (
                  <Circle className="w-8 h-8 text-slate-300" />
                )}
              </div>

              <div className={`p-5 rounded-2xl border transition-all ${
                step.status === 'todo' ? 'bg-white border-indigo-100 shadow-sm ring-1 ring-indigo-500/10' : 'bg-slate-50 border-slate-100'
              }`}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{step.title}</h3>
                  {step.date && (
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full uppercase tracking-wider">
                      <Calendar className="w-3 h-3" />
                      {step.date}
                    </div>
                  )}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                {step.link && (
                  <a
                    href={step.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors group"
                  >
                    Action Required
                    <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
