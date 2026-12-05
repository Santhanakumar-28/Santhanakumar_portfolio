import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { Cpu, Server, Database, Layout } from 'lucide-react';

const stackPillars = [
  {
    icon: Layout,
    title: 'AI & Machine Learning',
    desc: 'Machine Learning, Pandas, NumPy, Scikit-Learn, Regression & Classification Models.',
    color: 'from-indigo-500 to-cyan-400',
  },
  {
    icon: Server,
    title: 'APIs, Backend & Databases',
    desc: 'Flask, REST APIs, FastAPI, JWT Authentication, SQL, SQLite, PostgreSQL.',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Database,
    title: 'Programming & Web',
    desc: 'Python, Java, SQL, HTML, CSS.',
    color: 'from-cyan-400 to-emerald-400',
  },
  {
    icon: Cpu,
    title: 'Hardware & IoT',
    desc: 'Raspberry Pi 4, DHT11, IR Sensor, Ultrasonic Sensor, Sound Sensor, LEDs.',
    color: 'from-purple-400 to-pink-500',
  },
];

export const TechStack: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="03 // CORE STACK"
        title="Focused engineering capabilities"
        subtitle="Practical technologies across AI/ML, backend APIs, relational databases, and Raspberry Pi hardware."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stackPillars.map((pillar, i) => {
          const IconComponent = pillar.icon;
          return (
            <RevealOnScroll key={pillar.title} delay={i * 0.1}>
              <GlassCard className="p-6 h-full flex flex-col justify-between group">
                <div>
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${pillar.color} p-[1px] mb-6 shadow-lg`}>
                    <div className="w-full h-full bg-[#030014] rounded-[15px] flex items-center justify-center text-white">
                      <IconComponent className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{pillar.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">{pillar.desc}</p>
                </div>
              </GlassCard>
            </RevealOnScroll>
          );
        })}
      </div>
    </section>
  );
};
