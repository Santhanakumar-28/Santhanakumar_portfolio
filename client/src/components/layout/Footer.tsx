import React from 'react';
import { Github, Linkedin, Twitter, Sparkles, Heart, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../../lib/constants';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#030014] text-slate-400 overflow-hidden pt-16 pb-12">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-t from-indigo-900/20 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-indigo-400" />
              </div>
              <span className="font-bold text-xl text-white tracking-wide">{PERSONAL_INFO.name}</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center hover:text-indigo-400 hover:border-indigo-500/40 transition-all"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center hover:text-indigo-400 hover:border-indigo-500/40 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full glass-card flex items-center justify-center hover:text-indigo-400 hover:border-indigo-500/40 transition-all"
                aria-label="Twitter Profile"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-indigo-400 transition-colors">About & Bio</a></li>
              <li><a href="#skills" className="hover:text-indigo-400 transition-colors">Skills & Stack</a></li>
              <li><a href="#projects" className="hover:text-indigo-400 transition-colors">Featured Projects</a></li>
              <li><a href="#experience" className="hover:text-indigo-400 transition-colors">Career Timeline</a></li>
              <li><a href="#contact" className="hover:text-indigo-400 transition-colors">Contact Form</a></li>
            </ul>
          </div>

          {/* System Specs */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">Architecture</h4>
            <ul className="space-y-2 text-xs font-mono text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                System Operational
              </li>
              <li>React 19 & TypeScript</li>
              <li>WebGL 3D Engine (R3F)</li>
              <li>Tailwind CSS v4 Glass UI</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <p className="flex items-center gap-1">
            © {new Date().getFullYear()} {PERSONAL_INFO.fullName}. Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> & WebGL.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-card hover:text-white hover:border-indigo-500/50 transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-indigo-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};
