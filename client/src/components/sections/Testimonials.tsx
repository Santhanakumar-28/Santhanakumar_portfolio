import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { INITIAL_TESTIMONIALS } from '../../lib/constants';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => {
    setActiveIdx((current) => (current === 0 ? INITIAL_TESTIMONIALS.length - 1 : current - 1));
  };

  const next = () => {
    setActiveIdx((current) => (current === INITIAL_TESTIMONIALS.length - 1 ? 0 : current + 1));
  };

  const item = INITIAL_TESTIMONIALS[activeIdx];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-4xl mx-auto">
      <SectionHeading
        badge="12 // ENDORSEMENTS"
        title="Trusted by technology executives & leaders"
        subtitle="What engineering directors and executive leaders say about collaborating on high-stakes projects."
      />

      <RevealOnScroll>
        <GlassCard className="p-8 sm:p-12 relative overflow-hidden">
          <Quote className="w-16 h-16 text-indigo-500/10 absolute top-4 left-4 pointer-events-none" />

          <div className="relative z-10 space-y-6">
            {/* Stars */}
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>

            {/* Testimonial Content */}
            <p className="text-base sm:text-xl text-slate-200 font-light leading-relaxed italic">
              "{item.content}"
            </p>

            {/* Author */}
            <div className="flex items-center justify-between pt-6 border-t border-white/10">
              <div className="flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/40"
                />
                <div>
                  <h4 className="text-base font-bold text-white">{item.name}</h4>
                  <p className="text-xs text-slate-400 font-mono">
                    {item.role} — <span className="text-indigo-400">{item.company}</span>
                  </p>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="p-2 rounded-full glass-card hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="p-2 rounded-full glass-card hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </GlassCard>
      </RevealOnScroll>
    </section>
  );
};
