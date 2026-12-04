import React from 'react';
import { SectionHeading } from '../common/SectionHeading';
import { GlowCard } from '../animations/GlowCard';
import { RevealOnScroll } from '../animations/RevealOnScroll';
import { INITIAL_BLOG_POSTS } from '../../lib/constants';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../lib/utils';

export const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl mx-auto">
      <SectionHeading
        badge="13 // ARTICLES & THOUGHTS"
        title="Engineering insights & system architecture blog"
        subtitle="In-depth tutorials, performance post-mortems, and WebGL optimization techniques."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {INITIAL_BLOG_POSTS.map((post, index) => (
          <RevealOnScroll key={post._id} delay={index * 0.1}>
            <GlowCard className="h-full flex flex-col justify-between group border border-white/10">
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-indigo-600/80 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-wider">
                  {post.category}
                </span>
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center gap-4 text-xs font-mono text-slate-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      {formatDate(post.createdAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      {post.readTime} min read
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-mono text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group/link shrink-0"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </GlowCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
};
