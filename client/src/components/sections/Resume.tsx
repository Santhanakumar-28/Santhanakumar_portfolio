import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { PERSONAL_INFO } from '../../lib/constants';
import { Download, FileText, CheckCircle, Eye } from 'lucide-react';

export const Resume: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-5xl mx-auto">
      <SectionHeading
        badge="14 // CURRICULUM VITAE"
        title="Comprehensive Resume & Career Credentials"
        subtitle="Download my complete technical CV detailing full leadership history, publications, and system architecture qualifications."
      />

      <RevealOnScroll>
        <GlassCard className="p-8 sm:p-12 text-center relative overflow-hidden border border-indigo-500/30">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto mb-6 shadow-xl shadow-indigo-500/10">
            <FileText className="w-8 h-8" />
          </div>

          <h3 className="text-2xl font-bold text-white mb-2">{PERSONAL_INFO.fullName} — AI & Data Science</h3>
          <p className="text-xs font-mono text-indigo-400 mb-8 max-w-md mx-auto">
            Official PDF Document • Updated Dec 2026 • 1 Page
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto mb-10 text-xs font-mono text-slate-300">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Verified Identity</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>System Specs Included</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Full References</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={PERSONAL_INFO.resumeUrl}
              download
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all cursor-pointer"
            >
              <Download className="w-5 h-5" />
              <span>Download Official Resume (PDF)</span>
            </a>

            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-4 rounded-full glass-card hover:bg-white/10 text-white font-semibold text-sm border border-white/15 transition-all cursor-pointer"
            >
              <Eye className="w-4 h-4 text-indigo-400" />
              <span>Preview Online</span>
            </a>
          </div>
        </GlassCard>
      </RevealOnScroll>
    </section>
  );
};
