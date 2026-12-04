import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { PageTransition } from '../components/layout/PageTransition';
import { GlassCard } from '../components/common/GlassCard';
import { SEOHead } from '../components/common/SEOHead';
import { INITIAL_BLOG_POSTS } from '../lib/constants';
import { ArrowLeft, Calendar, Clock, Share2, Tag } from 'lucide-react';
import { formatDate } from '../lib/utils';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = INITIAL_BLOG_POSTS.find((b) => b.slug === slug) || INITIAL_BLOG_POSTS[0];

  return (
    <PageTransition>
      <SEOHead title={`${post.title} — Technical Article`} description={post.excerpt} />
      <article className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto relative z-10">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles Directory</span>
        </Link>

        {/* Header Metadata */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono">
              {post.category}
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              {post.readTime} min read
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
              {formatDate(post.createdAt)}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {post.title}
          </h1>
        </div>

        {/* Cover Photo */}
        <div className="rounded-2xl overflow-hidden border border-white/10 mb-12">
          <img src={post.coverImage} alt={post.title} className="w-full h-80 sm:h-96 object-cover" />
        </div>

        {/* Markdown Render Container */}
        <GlassCard className="p-8 sm:p-12 prose prose-invert prose-indigo max-w-none text-slate-200 leading-relaxed font-light">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </GlassCard>
      </article>
    </PageTransition>
  );
};
