import React, { useState } from 'react';
import { GlassCard } from '../../components/common/GlassCard';
import { Mail, Trash2, CheckCircle } from 'lucide-react';

const mockMessages = [
  {
    _id: 'm1',
    name: 'Sarah Connor',
    email: 'sarah@skynetlabs.io',
    subject: 'Consulting Inquiry for AI Platform Migration',
    message: 'We are looking for a Senior Staff Architect to audit our distributed cluster and WebGL 3D dashboard. Are you available for a quarterly contract?',
    createdAt: '2026-07-14',
  },
  {
    _id: 'm2',
    name: 'David Miller',
    email: 'david@venturecap.com',
    subject: 'Series B Tech Advisor Opportunity',
    message: 'Loved your 3D market analytics system! We would love to discuss an advisory role for our portfolio fintech companies.',
    createdAt: '2026-07-12',
  },
];

export const ManageMessages: React.FC = () => {
  const [messages, setMessages] = useState(mockMessages);

  const handleDelete = (id: string) => {
    setMessages((prev) => prev.filter((m) => m._id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Contact Transmissions Inbox</h1>
        <p className="text-xs font-mono text-slate-400 mt-1">Review inquiries received via portfolio contact form</p>
      </div>

      <div className="space-y-4">
        {messages.map((msg) => (
          <GlassCard key={msg._id} className="p-6 space-y-3 border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{msg.name}</h4>
                  <a href={`mailto:${msg.email}`} className="text-xs font-mono text-indigo-400">
                    {msg.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-slate-500">{msg.createdAt}</span>
                <button
                  onClick={() => handleDelete(msg._id)}
                  className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                  title="Delete Message"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div>
              <h5 className="text-sm font-semibold text-white mb-1">{msg.subject}</h5>
              <p className="text-xs text-slate-300 leading-relaxed font-light">{msg.message}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};
