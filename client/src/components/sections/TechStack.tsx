import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlassCard } from '../common/GlassCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { Cpu, Server, Database, Cloud, Layout, Shield } from 'lucide-react';

const stackPillars = [
  {
    icon: Layout,
    title: 'AI & Machine Learning',
    desc: 'TensorFlow, Scikit-learn, OpenCV, YOLOv8, NumPy, Pandas, Predictive Modeling.',
    color: 'from-indigo-500 to-cyan-400',
  },
  {
    icon: Server,
    title: 'IoT & Embedded Systems',
    desc: 'Raspberry Pi 4, GPIO Programming, Sensor Interfacing, Socket Programming.',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Database,
    title: 'Web & Backend',
    desc: 'Python, Flask, PHP, SQL, MySQL, HTML/CSS, JavaScript, Telegram Bot Integration.',
    color: 'from-cyan-400 to-emerald-400',
  },
  {
    icon: Cloud,
    title: 'Tools & Hardware',
    desc: 'Git, GitHub, VS Code, Power BI, Linux, DHT11, Ultrasonic & Sound Sensors.',
    color: 'from-purple-400 to-pink-500',
  },
];

export const TechStack: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="03 // ARCHITECTURAL PILLARS"
        title="Battle-tested core technologies"
        subtitle="Designed for maximum reliability, extreme speed, zero technical debt, and zero downtime."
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
