import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Terminal, Sparkles, Download, ArrowRight, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../../lib/constants';
import { TypingAnimation } from '../animations/TypingAnimation';
import { MagneticButton } from '../animations/MagneticButton';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Status Chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-indigo-500/30 text-xs font-mono text-indigo-300 mb-6 shadow-lg shadow-indigo-500/10"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-emerald-400 absolute" />
            <span className="ml-2">Available for ML Engineer and  Data Analyst</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.2]"
          >
            Hi, I'm <span className="text-gradient-purple">{PERSONAL_INFO.name}</span>
          </motion.h1>

          {/* Subtitle / Role Loop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-4 text-lg sm:text-xl md:text-2xl text-slate-300 font-medium flex items-center justify-center lg:justify-start gap-2 h-12"
          >
            <span>I am a</span>
            <TypingAnimation titles={PERSONAL_INFO.subtitles} />
          </motion.div>

          {/* Short Summary */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-6 text-sm sm:text-base text-slate-400 max-w-xl font-light leading-relaxed"
          >
            
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <MagneticButton>
              <a
                href="#projects"
                className="group flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all duration-300"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                className="flex items-center gap-2 px-7 py-3.5 rounded-full glass-card hover:bg-white/10 text-white font-semibold text-sm border border-white/15 transition-all duration-300"
              >
                <Download className="w-4 h-4 text-indigo-400" />
                <span>Download Resume</span>
              </a>
            </MagneticButton>
          </motion.div>

          {/* Floating Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-slate-400"
          >
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Right Photo */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.7, delay: 0.3 }}
           className="flex justify-center lg:justify-end"
        >
          <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/20 relative group glass-card p-2">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-[2rem]" />
            <img 
              src={PERSONAL_INFO.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(PERSONAL_INFO.name)}&size=512&background=4f46e5&color=fff`} 
              alt={PERSONAL_INFO.name} 
              className="w-full h-full object-cover rounded-[1.5rem] group-hover:scale-105 transition-transform duration-700 relative z-10" 
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { duration: 1, delay: 1.2 }, y: { repeat: Infinity, duration: 2, ease: 'easeInOut' } }}
        className="absolute bottom-8 text-slate-400 hover:text-white flex flex-col items-center gap-2 cursor-pointer"
      >
        <span className="text-[10px] uppercase font-mono tracking-widest text-slate-500">Scroll Down</span>
        <div className="w-6 h-10 rounded-full border-2 border-slate-700 flex items-start justify-center p-1">
          <div className="w-1.5 h-3 bg-indigo-400 rounded-full animate-bounce" />
        </div>
      </motion.a>
    </section>
  );
};
