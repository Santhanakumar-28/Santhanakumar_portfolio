import React from 'react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/layout/PageTransition';
import { GlassCard } from '../components/common/GlassCard';
import { Home, Sparkles } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center px-4 relative z-10 pt-20">
        <GlassCard className="p-12 text-center max-w-md w-full border border-indigo-500/30">
          <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto mb-6 shadow-xl shadow-indigo-500/20">
            <Sparkles className="w-10 h-10 animate-spin" style={{ animationDuration: '8s' }} />
          </div>
          <h1 className="text-6xl font-black text-white font-mono tracking-widest mb-2">404</h1>
          <h2 className="text-lg font-bold text-slate-200 mb-4">Coordinates Out of Bounds</h2>
          <p className="text-xs text-slate-400 font-mono mb-8 leading-relaxed">
            The spatial route or document you requested does not exist in this sector.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-lg shadow-indigo-600/30"
          >
            <Home className="w-4 h-4" />
            <span>Return to Core Sector</span>
          </Link>
        </GlassCard>
      </div>
    </PageTransition>
  );
};
