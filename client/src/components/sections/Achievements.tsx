import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { Trophy } from 'lucide-react';

const honors = [
  {
    title: 'AWS Certified Cloud Practitioner',
    organization: 'Amazon Web Services (AWS)',
    year: 'Cloud',
    desc: 'Validated foundational understanding of AWS cloud architecture, security, pricing, and core cloud services.',
  },
  {
    title: 'AWS AI Certified Cloud Practitioner',
    organization: 'Amazon Web Services (AWS)',
    year: 'AI & Cloud',
    desc: 'Certified in foundational AI, machine learning, and generative AI concepts and services on AWS.',
  },
  {
    title: '600+ LeetCode & 150+ CodeChef Problems',
    organization: 'LeetCode & CodeChef',
    year: '2025 – 2026',
    desc: 'Earned the LeetCode 100 Days Badge (2025) and LeetCode 50 Days Badge (2025, 2026) through consistent problem solving.',
  },
  {
    title: '2nd Prize — Mindspark',
    organization: 'Ramachandra College',
    year: 'DSA Competition',
    desc: 'Secured 2nd Prize in Algorithm Auction among 20+ teams based on Data Structures problems.',
  },
];

export const Achievements: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="11 // ACHIEVEMENTS"
        title="Certifications, Badges & Competition Honors"
        subtitle="Key milestones across cloud certifications, competitive coding streaks, and algorithmic competitions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {honors.map((item, index) => (
          <RevealOnScroll key={item.title} delay={index * 0.08}>
            <GlassCard className="p-6 h-full flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono text-amber-300 font-semibold px-2.5 py-1 rounded-full bg-amber-500/10">
                    {item.year}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-1 group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <h4 className="text-xs font-mono text-slate-400 mb-3">{item.organization}</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">{item.desc}</p>
              </div>
            </GlassCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};
