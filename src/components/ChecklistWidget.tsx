import React from 'react';
import { motion } from 'motion/react';
import { ClipboardCheck, Square, CheckSquare, Bell } from 'lucide-react';
import { ChecklistItem } from '../types';
import { cn } from '../lib/utils';

interface ChecklistWidgetProps {
  items: ChecklistItem[];
}

export const ChecklistWidget: React.FC<ChecklistWidgetProps> = ({ items }) => {
  const [completed, setCompleted] = React.useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setCompleted(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold text-slate-800 mb-6">Your Next Steps</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item, index) => {
          const isDone = completed[item.id] || item.completed;
          const colors = [
            'bg-amber-50 border-amber-100 text-amber-900 icon-bg-amber-100 icon-text-amber-600',
            'bg-indigo-50 border-indigo-100 text-indigo-900 icon-bg-indigo-100 icon-text-indigo-600',
            'bg-emerald-50 border-emerald-100 text-emerald-900 icon-bg-emerald-100 icon-text-emerald-600'
          ][index % 3].split(' ');

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => toggle(item.id)}
              className={cn(
                "p-5 rounded-2xl border flex items-start gap-4 cursor-pointer transition-all",
                isDone ? "opacity-50 scale-95" : "hover:shadow-md",
                colors[0], colors[1]
              )}
            >
              <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0", colors[3], colors[4])}>
                {index === 0 ? '📅' : index === 1 ? '📑' : '📍'}
              </div>
              <div>
                <h4 className={cn("text-sm font-bold", colors[2])}>{item.task}</h4>
                {item.dueDate && (
                  <p className="text-[11px] mt-1 opacity-80">Due {item.dueDate}</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
