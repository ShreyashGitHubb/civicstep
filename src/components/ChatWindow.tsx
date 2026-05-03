import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { Message } from '../types';
import { JargonText } from './JargonText';
import { cn } from '../lib/utils';

interface ChatWindowProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ messages, onSendMessage, isLoading }) => {
  const [input, setInput] = React.useState('');
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-100 shadow-xl z-10 w-full max-w-xl">
      {/* Header */}
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-100">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight text-slate-800">CivicStep</h1>
          <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider">Personalized Copilot</p>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("flex gap-4", msg.role === 'user' && "flex-row-reverse")}
          >
            <div className={cn(
              "w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs",
              msg.role === 'user' ? "bg-indigo-600 text-white" : "bg-slate-100"
            )}>
              {msg.role === 'user' ? 'S' : '🤖'}
            </div>
            <div className={cn(
              "max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed",
              msg.role === 'user' 
                ? "bg-indigo-600 text-white rounded-tr-none shadow-md" 
                : "bg-slate-100 text-slate-800 rounded-tl-none"
            )}>
              <JargonText text={msg.content} />
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs">🤖</div>
            <div className="bg-slate-100 text-slate-400 rounded-2xl rounded-tl-none p-4 italic text-sm font-medium">
              Consulting the civic library...
            </div>
          </motion.div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-4 bg-slate-50 border-t border-slate-200">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about voting..."
            className="w-full p-4 pr-12 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 text-sm shadow-inner bg-white"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-2 w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 disabled:bg-slate-300 transition-all active:scale-95 shadow-md"
          >
            ➔
          </button>
        </div>
        <p className="mt-3 text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">
          Non-partisan educational resource
        </p>
      </form>
    </div>
  );
};
