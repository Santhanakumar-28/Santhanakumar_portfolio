import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { AnimatedCounter } from '../animations/AnimatedCounter';
import { PERSONAL_INFO } from '../../lib/constants';
import { Award, Code, Globe, Terminal, Cpu, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="01 // ARCHITECT BIO"
        title="Engineering digital perfection with creative mastery"
        subtitle="A snapshot of my software engineering philosophy, experience background, and system metrics."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Side: Avatar/Glass Card */}
        <div className="lg:col-span-5 flex">
          <RevealOnScroll className="w-full flex">
            <GlassCard className="w-full relative flex flex-col justify-between overflow-hidden group border border-white/10">
              {/* Background Accent Mesh */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-3xl rounded-full pointer-events-none group-hover:bg-indigo-600/20 transition-all duration-500" />

              <div className="space-y-6 relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 p-[1px] shadow-xl">
                  <div className="w-full h-full bg-[#030014] rounded-[15px] flex items-center justify-center">
                    <Terminal className="w-10 h-10 text-indigo-400" />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white tracking-wide">{PERSONAL_INFO.fullName}</h3>
                  <p className="text-xs font-mono text-indigo-400 mt-1">{PERSONAL_INFO.title}</p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed font-light">
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              {/* Code Snippet Box */}
              <div className="mt-8 p-4 rounded-xl bg-[#030014]/80 border border-white/10 font-mono text-xs text-slate-300 space-y-1.5 shadow-inner">
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-[10px] text-slate-500">architect.ts</span>
                </div>
                <p><span className="text-purple-400">const</span> architect = &#123;</p>
                <p className="pl-4"><span className="text-indigo-400">status</span>: <span className="text-emerald-400">'Active'</span>,</p>
                <p className="pl-4"><span className="text-indigo-400">focus</span>: [<span className="text-cyan-300">'Microservices'</span>, <span className="text-cyan-300">'3D Graphics'</span>],</p>
                <p className="pl-4"><span className="text-indigo-400">philosophy</span>: <span className="text-amber-300">'Zero-compromise code'</span></p>
                <p>&#125;;</p>
              </div>
            </GlassCard>
          </RevealOnScroll>
        </div>

        {/* Right Side: Key Stats Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <RevealOnScroll delay={0.1}>
            <GlassCard className="p-6 h-full flex flex-col justify-between">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  <AnimatedCounter value={PERSONAL_INFO.yearsExperience} />
                </span>
                <h4 className="text-sm font-semibold text-slate-200 mt-1">Years of Craftsmanship</h4>
                <p className="text-xs text-slate-400 mt-1">Engineering robust software across multiple web eras.</p>
              </div>
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <GlassCard className="p-6 h-full flex flex-col justify-between">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  <AnimatedCounter value={PERSONAL_INFO.completedProjects} />
                </span>
                <h4 className="text-sm font-semibold text-slate-200 mt-1">Shipped Projects</h4>
                <p className="text-xs text-slate-400 mt-1">Production applications spanning fintech, AI, & SaaS.</p>
              </div>
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.3}>
            <GlassCard className="p-6 h-full flex flex-col justify-between">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  <AnimatedCounter value={PERSONAL_INFO.codeCommits} />
                </span>
                <h4 className="text-sm font-semibold text-slate-200 mt-1">Production Commits</h4>
                <p className="text-xs text-slate-400 mt-1">Clean, battle-tested, type-safe open-source & enterprise code.</p>
              </div>
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.4}>
            <GlassCard className="p-6 h-full flex flex-col justify-between">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  <AnimatedCounter value={PERSONAL_INFO.satisfiedClients} />
                </span>
                <h4 className="text-sm font-semibold text-slate-200 mt-1">Global Clients</h4>
                <p className="text-xs text-slate-400 mt-1">High-impact partners from startups to enterprise brands.</p>
              </div>
            </GlassCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
