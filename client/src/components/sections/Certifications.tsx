import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { ShieldCheck } from 'lucide-react';

const certs = [
  {
    title: 'Introduction to Internet of Things (IIoT)',
    issuer: 'NPTEL',
    date: 'Completed',
    category: 'IoT',
  },
  {
    title: 'Blockchain and its Applications',
    issuer: 'NPTEL',
    date: 'Completed',
    category: 'Blockchain',
  },
  {
    title: 'Human Computer Interaction',
    issuer: 'NPTEL',
    date: 'Completed',
    category: 'HCI',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Certified',
    category: 'Cloud',
  },
  {
    title: 'AWS AI Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Certified',
    category: 'Cloud & AI',
  },
  {
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE',
    date: 'May 2025',
    category: 'Data Science',
  },
  {
    title: 'Introduction to SQL',
    issuer: 'Simplilearn',
    date: 'May 2025',
    category: 'Databases',
  },
  {
    title: 'Excel Advanced Expert',
    issuer: 'Udemy',
    date: 'May 2025',
    category: 'Analytics',
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco',
    date: 'Dec 2024',
    category: 'Networking',
  },
  {
    title: 'Programming Using Python',
    issuer: 'Cisco',
    date: 'Oct 2024',
    category: 'Programming',
  },
];

export const Certifications: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="07 // CERTIFICATIONS"
        title="Verified Credentials & Certifications"
        subtitle="Certifications spanning AWS Cloud & AI, NPTEL, Cisco, HP LIFE, Simplilearn, and Udemy."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {certs.map((cert, index) => (
          <RevealOnScroll key={cert.title} delay={index * 0.06}>
            <GlassCard className="p-6 flex flex-col justify-between h-full group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    {cert.category}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs font-mono text-slate-400 mb-4">{cert.issuer}</p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>{cert.issuer}</span>
                <span className="text-indigo-400">{cert.date}</span>
              </div>
            </GlassCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};
