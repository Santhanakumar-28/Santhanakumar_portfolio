import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { INITIAL_EDUCATION } from '../../lib/constants';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import { formatDate } from '../../lib/utils';

export const Education: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-5xl mx-auto">
      <SectionHeading
        badge="06 // ACADEMIC BACKGROUND"
        title="Rigorous foundations in computer science & distributed systems"
        subtitle="Degrees, research specializations, and honors in computer engineering."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {INITIAL_EDUCATION.map((edu, index) => (
          <RevealOnScroll key={edu._id} delay={index * 0.1}>
            <GlassCard className="p-6 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  {edu.grade && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
                      {edu.grade}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white mb-1">{edu.degree}</h3>
                <h4 className="text-xs font-mono text-indigo-400 mb-3">{edu.institution}</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light mb-4">{edu.description}</p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  {formatDate(edu.startDate)} — {edu.endDate ? formatDate(edu.endDate) : 'Present'}
                </span>
                <span>{edu.field}</span>
              </div>
            </GlassCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};
