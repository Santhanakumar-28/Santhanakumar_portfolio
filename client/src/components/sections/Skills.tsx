import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { INITIAL_SKILLS } from '../../lib/constants';

const categories = ['All', 'Frontend', 'Backend', 'Database', 'DevOps & Cloud', 'Tools & Methods'];

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? INITIAL_SKILLS
      : INITIAL_SKILLS.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="02 // TECHNICAL PROFICIENCY"
        title="Command over the modern software stack"
        subtitle="End-to-end expertise across frontend frameworks, backend engines, databases, cloud, and microservice infrastructure."
      />

      {/* Category Pills */}
      <RevealOnScroll className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'glass-card text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </RevealOnScroll>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill, index) => (
          <RevealOnScroll key={skill._id} delay={index * 0.05}>
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-sm font-mono">
                    {skill.name.substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{skill.name}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">{skill.category}</span>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-indigo-400">{skill.proficiency}%</span>
              </div>

              {/* Progress Bar Container */}
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>
            </GlassCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};
