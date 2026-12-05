import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { Code2, Cpu, Sparkles, Layers } from 'lucide-react';

const services = [
  {
    icon: Sparkles,
    title: 'AI & Machine Learning Models',
    desc: 'Building and evaluating regression and classification models with Python, Scikit-Learn, Pandas, and NumPy.',
  },
  {
    icon: Code2,
    title: 'REST APIs & Backend Services',
    desc: 'Developing clean, authenticated backend services with Flask, FastAPI, JWT Authentication, SQLite, and PostgreSQL.',
  },
  {
    icon: Layers,
    title: 'Data-Driven Web Applications',
    desc: 'Building responsive full-stack interfaces with HTML, CSS, Python, and Flask backed by relational databases.',
  },
  {
    icon: Cpu,
    title: 'IoT & Raspberry Pi Integration',
    desc: 'Interfacing Raspberry Pi 4 with DHT11, IR, Ultrasonic, Sound sensors, and LEDs for real-world automation.',
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="04 // WHAT I BUILD"
        title="Practical AI, API & IoT solutions"
        subtitle="Hands-on engineering across machine learning pipelines, backend web applications, and sensor-driven systems."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
