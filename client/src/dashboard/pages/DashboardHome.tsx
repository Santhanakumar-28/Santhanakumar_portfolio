import React from 'react';
import { GlassCard } from '../../components/common/GlassCard';
import { FolderKanban, MessageSquare, Eye, ShieldCheck } from 'lucide-react';
import { INITIAL_PROJECTS } from '../../lib/constants';

export const DashboardHome: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard Command Center</h1>
        <p className="text-xs font-mono text-slate-400 mt-1">Overview of database records and system analytics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <FolderKanban className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono text-emerald-400">Live</span>
          </div>
          <h3 className="text-3xl font-extrabold text-white">{INITIAL_PROJECTS.length}</h3>
          <p className="text-xs text-slate-400 font-mono mt-1">Active Portfolio Projects</p>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono text-indigo-400">Inbox</span>
          </div>
          <h3 className="text-3xl font-extrabold text-white">4</h3>
          <p className="text-xs text-slate-400 font-mono mt-1">Contact Inquiries</p>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Eye className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono text-cyan-400">+24% this week</span>
          </div>
          <h3 className="text-3xl font-extrabold text-white">12,450</h3>
          <p className="text-xs text-slate-400 font-mono mt-1">Total Page Impressions</p>
        </GlassCard>
      </div>

      <GlassCard className="p-6 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          System Environment Health Status
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between">
            <span className="text-slate-400">Database Connection</span>
            <span className="text-emerald-400">Connected (MongoDB Atlas)</span>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between">
            <span className="text-slate-400">JWT Token Auth</span>
            <span className="text-emerald-400">Active Session</span>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
