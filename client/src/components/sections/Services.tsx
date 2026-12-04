import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { Code2, Cpu, Sparkles, Shield, Rocket, Layers } from 'lucide-react';

const services = [
  {
    icon: Sparkles,
    title: 'AI Model Development',
    desc: 'Building and training custom machine learning models for computer vision and data analysis.',
  },
  {
    icon: Code2,
    title: 'Predictive Maintenance Solutions',
    desc: 'Developing AI-powered systems that continuously monitor sensor data to detect potential component failures.',
  },
  {
    icon: Layers,
    title: 'Full-Stack Web Applications',
    desc: 'Creating end-to-end web applications with PHP, Python, Flask, HTML, CSS, and JavaScript.',
  },
  {
    icon: Cpu,
    title: 'Hardware & Sensor Integration',
    desc: 'Interfacing Raspberry Pi with various sensors, GPIO programming, and socket programming for IoT projects.',
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="04 // SERVICES & OFFERINGS"
        title="Solutions designed for visionary teams"
        subtitle="Specialized architectural engineering services tailored for tech enterprises and ambitious startups."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const IconComp = service.icon;
          return (
            <RevealOnScroll key={service.title} delay={index * 0.08}>
              <GlassCard className="p-6 h-full flex flex-col justify-between group">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">{service.desc}</p>
                </div>
              </GlassCard>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
};
