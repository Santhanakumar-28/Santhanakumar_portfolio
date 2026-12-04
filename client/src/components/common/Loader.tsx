import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export const Loader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let current = 0;

    const tick = () => {
      if (cancelled) return;
      // Add a random chunk between 8-18 each tick (every 60ms) → reaches 100 in ~500-800ms
      current = Math.min(100, current + Math.floor(Math.random() * 11) + 8);
      setProgress(current);

      if (current >= 100) {
        setTimeout(() => {
          if (!cancelled) setLoading(false);
        }, 400);
      } else {
        setTimeout(tick, 60);
      }
    };

    setTimeout(tick, 60);
    return () => { cancelled = true; };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 bg-[#030014] flex flex-col items-center justify-center p-4 selection:bg-none select-none"
        >
          {/* Glowing Aura Orb */}
          <div className="relative mb-8">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-[1px] animate-pulse shadow-[0_0_50px_rgba(99,102,241,0.5)]">
              <div className="w-full h-full bg-[#030014] rounded-[15px] flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-xl font-bold tracking-widest text-white font-mono uppercase mb-4 flex items-center gap-2">
            INITIALIZING <span className="text-indigo-400">AURA SYSTEM</span>
          </h1>

          {/* Progress Bar Container */}
          <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
            <motion.div
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>

          {/* Metric Status */}
          <div className="mt-3 text-xs font-mono text-slate-400 tracking-wider">
            {Math.min(progress, 100)}% — COMPILING WEBGLEFFECTS
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
