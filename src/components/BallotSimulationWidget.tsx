import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ArrowRight, Check, Lock, ScanLine } from 'lucide-react';
import { BallotStep } from '../types';

interface BallotSimulationWidgetProps {
  steps: BallotStep[];
}

export const BallotSimulationWidget: React.FC<BallotSimulationWidgetProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [verified, setVerified] = React.useState<Record<number, boolean>>({});

  const handleVerify = () => {
    setVerified(prev => ({ ...prev, [currentStep]: true }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const step = steps[currentStep];
  const isVerified = verified[currentStep];

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Day in the Life of a Ballot</h2>
      </div>

      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="h-full bg-indigo-900 rounded-3xl p-8 shadow-xl text-white flex flex-col md:flex-row items-center gap-8 overflow-hidden"
          >
            <div className="flex-1 space-y-4 text-left">
              <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Simulation: Step {currentStep + 1} of {steps.length}
              </span>
              <h3 className="text-3xl font-bold leading-tight">{step?.title}</h3>
              <p className="text-indigo-100 text-sm leading-relaxed">{step?.description}</p>
              
              <div className="mt-8">
                {isVerified ? (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    {currentStep < steps.length - 1 ? (
                      <button
                        onClick={nextStep}
                        className="px-6 py-3 bg-white text-indigo-900 font-bold rounded-2xl shadow-lg flex items-center gap-2 hover:bg-indigo-50 transition-colors"
                      >
                        Move to Next Station
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <div className="px-6 py-3 bg-emerald-400/20 text-emerald-400 font-bold rounded-2xl border border-emerald-400/30 flex items-center gap-3">
                        <Lock className="w-4 h-4" />
                        Ballot Audit Complete
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <button
                    onClick={handleVerify}
                    className="px-8 py-4 bg-emerald-400 text-emerald-900 font-bold rounded-2xl shadow-lg shadow-emerald-900/20 hover:bg-emerald-300 active:scale-[0.98] transition-all flex items-center gap-2"
                  >
                    {step?.label || 'Verify Action'}
                    <span className="text-xl">→</span>
                  </button>
                )}
              </div>
            </div>

            <div className="w-full md:w-[320px] h-[240px] bg-indigo-800/50 rounded-2xl border-2 border-dashed border-indigo-400/30 flex flex-col items-center justify-center relative overflow-hidden">
               <motion.div 
                animate={isVerified ? { rotate: 0, scale: 1.05 } : { rotate: 2, scale: 1 }}
                className="w-48 h-24 bg-white rounded-lg p-3 text-slate-900 shadow-2xl relative z-10"
               >
                <div className="h-1 w-12 bg-slate-200 mb-2"></div>
                <div className="h-1 w-32 bg-slate-200 mb-4"></div>
                <div className="h-6 w-full border-b-2 border-indigo-500 italic font-serif text-sm">
                  {isVerified ? "Jane Doe" : "Verifying..."}
                </div>
              </motion.div>

              {!isVerified && (
                <motion.div 
                  animate={{ y: [0, 80, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute top-10 left-0 right-0 h-0.5 bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)] z-20"
                />
              )}

              <div className="absolute -bottom-4 right-4 bg-amber-400 p-2 rounded-lg text-amber-900 text-[10px] font-bold z-30 shadow-lg">
                {isVerified ? (
                  <div className="flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    MATCH FOUND
                  </div>
                ) : 'SCANNING BIOMETRICS...'}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex justify-center gap-3">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-500 ${
              i === currentStep ? 'w-12 bg-indigo-500' : 'w-2 bg-slate-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
