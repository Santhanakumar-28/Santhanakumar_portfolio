import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { PERSONAL_INFO } from '../../lib/constants';
import { Github, GitCommit, GitPullRequest, Star, Flame } from 'lucide-react';

export const GitHubStats: React.FC = () => {
  // Generate contribution grid blocks simulation
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const gridBlocks = Array.from({ length: 154 }, (_, i) => {
    const intensity = Math.floor(Math.random() * 5);
    return intensity;
  });

  const getIntensityColor = (intensity: number) => {
    switch (intensity) {
      case 0: return 'bg-white/5';
      case 1: return 'bg-indigo-900/40';
      case 2: return 'bg-indigo-700/60';
      case 3: return 'bg-indigo-500';
      case 4: return 'bg-purple-400';
      default: return 'bg-white/5';
    }
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="09 // OPEN SOURCE ACTIVITY"
        title="GitHub Ecosystem Metrics"
        subtitle="Live snapshot of continuous open-source contributions, repositories, and streak velocity."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Side Stats Cards */}
        <div className="lg:col-span-4 space-y-4">
          <RevealOnScroll delay={0.1}>
            <GlassCard className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <GitCommit className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-100 mb-1">250+</div>
                  <div className="text-sm text-slate-400 font-mono">Total Commits</div>
                </div>
              </div>
              <Github className="w-5 h-5 text-slate-500" />
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <GlassCard className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <GitPullRequest className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-100 mb-1">25+</div>
                  <div className="text-sm text-slate-400 font-mono">Pull Requests</div>
                </div>
              </div>
              <Github className="w-5 h-5 text-slate-500" />
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.3}>
            <GlassCard className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">100 Days</h4>
                  <p className="text-xs text-slate-400 font-mono">Longest Daily Streak</p>
                </div>
              </div>
              <Star className="w-5 h-5 text-slate-500" />
            </GlassCard>
          </RevealOnScroll>
        </div>

        {/* Right Side Contribution Grid */}
        <div className="lg:col-span-8 flex">
          <RevealOnScroll className="w-full flex">
            <GlassCard className="w-full p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <Github className="w-5 h-5 text-indigo-400" />
                    250+ contributions in the last year
                  </h4>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                    Active Streak
                  </span>
                </div>

                {/* Grid */}
                <div className="overflow-x-auto pb-2">
                  <div className="grid grid-rows-7 grid-flow-col gap-1.5 min-w-[600px]">
                    {gridBlocks.map((intensity, idx) => (
                      <div
                        key={idx}
                        className={`w-3.5 h-3.5 rounded-sm transition-all hover:scale-125 ${getIntensityColor(
                          intensity
                        )}`}
                        title={`Activity level: ${intensity}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Grid Legend */}
              <div className="mt-6 flex items-center justify-between text-xs font-mono text-slate-400 pt-4 border-t border-white/10">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-indigo-400 transition-colors"
                >
                  github.com/Santhanakumar-28
                </a>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  <div className="w-3 h-3 rounded-sm bg-white/5" />
                  <div className="w-3 h-3 rounded-sm bg-indigo-900/40" />
                  <div className="w-3 h-3 rounded-sm bg-indigo-700/60" />
                  <div className="w-3 h-3 rounded-sm bg-indigo-500" />
                  <div className="w-3 h-3 rounded-sm bg-purple-400" />
                  <span>More</span>
                </div>
              </div>
            </GlassCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
