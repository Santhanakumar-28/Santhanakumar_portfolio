import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { INITIAL_EXPERIENCES } from '../../lib/constants';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { formatDate } from '../../lib/utils';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-5xl mx-auto">
      <SectionHeading
        badge="05 // CAREER TIMELINE"
        title="Proven track record of architectural leadership"
        subtitle="Chronological timeline of principal software engineering roles and key enterprise achievements."
      />

      <div className="relative border-l border-indigo-500/30 ml-4 sm:ml-8 space-y-12">
        {INITIAL_EXPERIENCES.map((exp, index) => (
          <RevealOnScroll key={exp._id} delay={index * 0.1}>
            <div className="relative pl-6 sm:pl-10">
              {/* Timeline Bullet Point */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#030014] border-2 border-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/40">
                <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
              </div>

              <GlassCard className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <h4 className="text-sm font-semibold text-indigo-400 mt-0.5">{exp.company}</h4>
                  </div>
                  <div className="flex flex-col sm:items-end text-xs font-mono text-slate-400 gap-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      {formatDate(exp.startDate)} — {exp.current ? 'Present' : exp.endDate ? formatDate(exp.endDate) : ''}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5 mb-6">
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[11px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};
