import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PageTransition } from '../components/layout/PageTransition';
import { GlassCard } from '../components/common/GlassCard';
import { SEOHead } from '../components/common/SEOHead';
import { INITIAL_PROJECTS } from '../lib/constants';
import { ArrowLeft, ExternalLink, Github, Sparkles, CheckCircle2 } from 'lucide-react';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = INITIAL_PROJECTS.find((p) => p.slug === slug) || INITIAL_PROJECTS[0];

  return (
    <PageTransition>
      <SEOHead title={`${project.title} — Portfolio Showcase`} description={project.description} />
      <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Overview</span>
        </Link>

        {/* Header Title */}
        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono">
              {project.category}
            </span>
            {project.featured && (
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Featured Project
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">{project.title}</h1>
          <p className="text-base text-slate-300 font-light max-w-3xl leading-relaxed">{project.description}</p>
        </div>

        {/* Hero Image */}
        <div className="rounded-2xl overflow-hidden border border-white/10 mb-12 shadow-2xl">
          <img src={project.thumbnail} alt={project.title} className="w-full h-[400px] object-cover" />
        </div>

        {/* Detailed Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <GlassCard className="p-8">
              <h2 className="text-xl font-bold text-white mb-4">Architectural Overview</h2>
              <p className="text-sm text-slate-300 leading-relaxed font-light whitespace-pre-line">
                {project.longDescription || project.description}
              </p>
            </GlassCard>

            {project.images && project.images.length > 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">System Visual Gallery</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.images.slice(1).map((img, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden border border-white/10">
                      <img src={img} alt={`Gallery ${idx}`} className="w-full h-48 object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Spec Box */}
          <div className="space-y-6">
            <GlassCard className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-400 font-mono uppercase mb-3">Technologies Employed</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-indigo-300 text-xs font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/30"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Launch Live Platform</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded-xl glass-card hover:bg-white/10 text-slate-300 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all border border-white/10"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
