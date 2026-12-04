import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { ShieldCheck, ExternalLink, Award } from 'lucide-react';

const certs = [
  {
    title: 'Introduction to Internet of Things (IoT)',
    issuer: 'NPTEL',
    date: 'Jul–Oct 2025',
    id: 'Score: 63/100',
    link: '#',
  },
  {
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE',
    date: 'May 2025',
    id: 'HP-DSA-2025',
    link: '#',
  },
  {
    title: 'Introduction to SQL',
    issuer: 'Simplilearn',
    date: 'May 2025',
    id: 'SIM-SQL-2025',
    link: '#',
  },
  {
    title: 'Excel Advanced Expert',
    issuer: 'Udemy',
    date: 'May 2025',
    id: 'UDE-EXL-2025',
    link: '#',
  },
  {
    title: 'Networking Basics & Programming Using Python',
    issuer: 'Cisco',
    date: 'Oct-Dec 2024',
    id: 'CISCO-2024',
    link: '#',
  }
];

export const Certifications: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="07 // CREDENTIALS & CERTS"
        title="Verified Industry Certifications"
        subtitle="Professional credentials validating expertise in cloud systems, database engineering, and containerization."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {certs.map((cert, index) => (
          <RevealOnScroll key={cert.title} delay={index * 0.1}>
            <GlassCard className="p-6 flex flex-col justify-between h-full group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <h3 className="text-base font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-slate-400 mb-4">{cert.issuer}</p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>ID: {cert.id}</span>
                <span className="text-indigo-400">{cert.date}</span>
              </div>
            </GlassCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};
