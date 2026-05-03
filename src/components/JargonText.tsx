import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

interface JargonTextProps {
  text: string;
}

export const JargonText: React.FC<JargonTextProps> = ({ text }) => {
  // We need to render the markdown but also handle our custom <jargon> tags.
  // One way is to use a custom component for react-markdown if it supported custom tags,
  // but <jargon> isn't standard HTML. We'll parse it separately or use a regex to handle it
  // as a custom element in markdown if possible, but simplest is to use the existing logic
  // and wrap the non-jargon parts in Markdown.

  const parts = text.split(/(<jargon[^>]*>.*?<\/jargon>)/g);

  return (
    <div className="prose prose-sm max-w-none text-inherit leading-relaxed prose-p:my-2 prose-strong:text-indigo-600 prose-code:text-indigo-500">
      {parts.map((part, index) => {
        const match = part.match(/<jargon term="([^"]*)" explanation="([^"]*)">(.*?)<\/jargon>/);
        if (match) {
          const [, term, explanation, content] = match;
          return (
            <Tooltip key={index} term={term} explanation={explanation}>
              <span className="border-b-2 border-indigo-400 font-semibold cursor-help hover:text-indigo-700 transition-colors">
                {content}
              </span>
            </Tooltip>
          );
        }
        return <ReactMarkdown key={index}>{part}</ReactMarkdown>;
      })}
    </div>
  );
};

const Tooltip: React.FC<{ term: string; explanation: string; children: React.ReactNode }> = ({ term, explanation, children }) => {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <span className="relative inline-block" onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)}>
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.span
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl ring-1 ring-white/10"
          >
            <span className="font-bold block mb-1 uppercase tracking-wider text-[10px] text-emerald-400">
              Civic Insight: {term}
            </span>
            {explanation}
            <span className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900" />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
};
