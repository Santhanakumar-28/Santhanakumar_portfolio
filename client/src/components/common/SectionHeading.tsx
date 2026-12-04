import React from 'react';
import { Sparkles } from 'lucide-react';
import { RevealOnScroll } from '../animations/RevealOnScroll';

interface SectionHeadingProps {
  badge: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  center = true,
}) => {
  return (
    <RevealOnScroll className={`mb-16 ${center ? 'text-center' : 'text-left'}`}>
      {/* Badge */}
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono tracking-widest uppercase mb-4 ${
          center ? 'mx-auto' : ''
        }`}
      >
        <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
        <span>{badge}</span>
      </div>

      {/* Main Title */}
      <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white max-w-3xl leading-tight ${center ? 'mx-auto' : ''}`}>
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p className={`mt-4 text-slate-400 text-base sm:text-lg max-w-2xl font-light leading-relaxed ${center ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </RevealOnScroll>
  );
};
