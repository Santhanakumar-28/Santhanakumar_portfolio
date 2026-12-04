import React, { useState } from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlowCard } from '../animations/GlowCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { INITIAL_PROJECTS } from '../../lib/constants';
import { ExternalLink, Github, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = ['All', 'Full-Stack', 'Backend', 'AI / ML'];

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? INITIAL_PROJECTS
      : INITIAL_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="08 // FEATURED WORK"
        title="Engineering projects built for high scale"
        subtitle="Explore selected applications featuring interactive WebGL interfaces, real-time analytics, and clean microservice architectures."
      />

      {/* Category Pills */}
      <RevealOnScroll className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
                : 'glass-card text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </RevealOnScroll>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, index) => (
          <RevealOnScroll key={project._id} delay={index * 0.1}>
            <GlowCard className="h-full flex flex-col justify-between group border border-white/10">
              {/* Thumbnail Image Container */}
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-[#030014]/40 to-transparent" />

                {/* Badges Overlay */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {project.featured && (
                    <span className="px-3 py-1 rounded-full bg-indigo-600/80 backdrop-blur-md text-white text-[10px] font-mono font-semibold flex items-center gap-1 shadow-md">
                      <Sparkles className="w-3 h-3 text-amber-300" /> FEATURED
                    </span>
                  )}
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-slate-300 text-[10px] font-mono">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content Box */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light mb-6">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links Row */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group/link"
                    >
                      <span>Inspect Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>

                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg glass-card hover:text-white transition-colors"
                          title="GitHub Source Code"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-lg shadow-indigo-600/30"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </GlowCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};
