import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { CODING_PROFILES } from '../../lib/constants';
import { Code, ExternalLink, Award, Trophy } from 'lucide-react';

export const CodingProfiles: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="10 // ALGORITHMIC PROWESS"
        title="Competitive Coding Profiles"
        subtitle="Rankings and problem solving scores across algorithmic challenge platforms."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CODING_PROFILES.map((profile, i) => (
          <RevealOnScroll key={profile.platform} delay={i * 0.1}>
            <GlassCard className="p-6 h-full flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{profile.platform}</h3>
                      <p className="text-xs font-mono text-slate-400">@{profile.username}</p>
                    </div>
                  </div>
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <div className="space-y-2 mt-4">
                  {profile.stats.problemsSolved && (
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Problems Solved</span>
                      <span className="text-white font-bold">{profile.stats.problemsSolved}+</span>
                    </div>
                  )}
                  {profile.stats.rating && (
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Rating</span>
                      <span className="text-indigo-400 font-bold">{profile.stats.rating}</span>
                    </div>
                  )}
                  {profile.stats.globalRank && (
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Global Rank</span>
                      <span className="text-cyan-400 font-bold">Top {profile.stats.globalRank}</span>
                    </div>
                  )}
                </div>
              </div>

              {profile.stats.badge && (
                <div className="mt-6 pt-3 border-t border-white/10 text-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-[10px] uppercase tracking-wider">
                    {profile.stats.badge}
                  </span>
                </div>
              )}
            </GlassCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};
