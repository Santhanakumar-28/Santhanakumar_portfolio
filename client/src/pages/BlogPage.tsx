import React, { useState } from 'react';
import { PageTransition } from '../components/layout/PageTransition';
import { SectionHeading } from '../components/common/SectionHeading';
import { GlowCard } from '../components/animations/GlowCard';
import { SEOHead } from '../components/common/SEOHead';
import { INITIAL_BLOG_POSTS } from '../lib/constants';
import { Search, Calendar, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate } from '../lib/utils';

export const BlogPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = INITIAL_BLOG_POSTS.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PageTransition>
      <SEOHead title="Articles & Insights — Software Architecture" description="Technical writing on WebGL performance, React 19, microservices, and design patterns." />
      <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <SectionHeading
          badge="ARTICLES & PUBLICATIONS"
          title="Insights into modern software engineering"
          subtitle="Explore architectural analyses, performance benchmark breakdowns, and frontend performance frameworks."
        />

        {/* Search Input */}
        <div className="max-w-md mx-auto mb-16 relative">
          <Search className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search articles by topic or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <GlowCard key={post._id} className="h-full flex flex-col justify-between border border-white/10">
              <div className="relative h-56 w-full overflow-hidden">
                <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-indigo-600/80 text-white text-[10px] font-mono uppercase">
                  {post.category}
                </span>
              </div>

              <div className="p-8 flex flex-col justify-between flex-grow">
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

                  <h2 className="text-xl font-bold text-white mb-3 hover:text-indigo-400 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-mono text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};
