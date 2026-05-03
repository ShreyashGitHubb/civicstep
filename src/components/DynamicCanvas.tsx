import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WidgetData } from '../types';
import { TimelineWidget } from './TimelineWidget';
import { BallotSimulationWidget } from './BallotSimulationWidget';
import { ChecklistWidget } from './ChecklistWidget';
import { Inbox, Compass } from 'lucide-react';

interface DynamicCanvasProps {
  widget: WidgetData | null;
}

export const DynamicCanvas: React.FC<DynamicCanvasProps> = ({ widget }) => {
  return (
    <div className="flex-1 h-full bg-slate-50 relative overflow-hidden flex flex-col">
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-indigo-200 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-emerald-100 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 flex-1 flex flex-col p-8 space-y-8 overflow-hidden">
        <AnimatePresence mode="wait">
          {widget ? (
            <motion.div
              key={widget.type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col"
            >
              <div className="flex-1 overflow-y-auto custom-scrollbar p-1">
                {widget.type === 'timeline' && widget.timeline && (
                  <TimelineWidget steps={widget.timeline} />
                )}
                {widget.type === 'ballot_simulation' && widget.ballotSteps && (
                  <BallotSimulationWidget steps={widget.ballotSteps} />
                )}
                {widget.type === 'checklist' && widget.checklist && (
                  <ChecklistWidget items={widget.checklist} />
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center p-12 max-w-2xl mx-auto"
            >
              <div className="w-24 h-24 rounded-[2rem] bg-white shadow-2xl flex items-center justify-center mb-10 relative group">
                <Compass className="w-10 h-10 text-indigo-500 animate-spin-slow group-hover:scale-110 transition-transform" />
                <div className="absolute inset-[-10px] rounded-[2.5rem] border-2 border-dashed border-indigo-200 animate-spin-veryslow opacity-50" />
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Navigate Your Democracy</h2>
              <p className="text-slate-500 text-lg leading-relaxed font-normal">
                CivicStep transforms complex election data into a clear, visual roadmap. 
                Tell me where you live to get started with your personalized journey.
              </p>
              
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                <div className="p-4 bg-white rounded-2xl border border-slate-100 flex items-center gap-3 shadow-sm text-left">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">1</div>
                  <span className="text-sm font-medium text-slate-600">Personalized Timeline</span>
                </div>
                <div className="p-4 bg-white rounded-2xl border border-slate-100 flex items-center gap-3 shadow-sm text-left">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">2</div>
                  <span className="text-sm font-medium text-slate-600">Ballot Audit Sim</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
