import React, { useState } from 'react';
import { GlassCard } from '../../components/common/GlassCard';
import { INITIAL_PROJECTS } from '../../lib/constants';
import { Plus, Trash2, Edit2, ExternalLink } from 'lucide-react';
import { Project } from '../../types';

export const ManageProjects: React.FC = () => {
  const [projectsList, setProjectsList] = useState<Project[]>(INITIAL_PROJECTS);
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Full-Stack' | 'Frontend' | 'Backend' | 'AI / ML'>('Full-Stack');
  const [newDesc, setNewDesc] = useState('');

  const handleDelete = (id: string) => {
    setProjectsList((prev) => prev.filter((p) => p._id !== id));
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    const newProj: Project = {
      _id: `proj_${Date.now()}`,
      title: newTitle,
      slug: newTitle.toLowerCase().replace(/\s+/g, '-'),
      description: newDesc,
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
      techStack: ['React 19', 'TypeScript', 'Tailwind CSS'],
      category: newCategory,
      featured: false,
      order: projectsList.length + 1,
    };
    setProjectsList([newProj, ...projectsList]);
    setShowModal(false);
    setNewTitle('');
    setNewDesc('');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Portfolio Projects</h1>
          <p className="text-xs font-mono text-slate-400 mt-1">Add, modify, or remove project showcase records</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-lg shadow-indigo-600/30 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Project Record</span>
        </button>
      </div>

      <GlassCard className="p-6 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-white/10 text-slate-400 font-mono">
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Featured</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-mono">
            {projectsList.map((project) => (
              <tr key={project._id} className="hover:bg-white/[0.02]">
                <td className="py-4 px-4 font-bold text-white">{project.title}</td>
                <td className="py-4 px-4 text-indigo-400">{project.category}</td>
                <td className="py-4 px-4">
                  {project.featured ? (
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[10px]">Featured</span>
                  ) : (
                    <span className="text-slate-500">Standard</span>
                  )}
                </td>
                <td className="py-4 px-4 text-right space-x-2">
                  <button
                    onClick={() => handleDelete(project._id)}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                    title="Delete Project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <GlassCard className="max-w-md w-full p-6 space-y-4 border border-indigo-500/30">
            <h3 className="text-lg font-bold text-white">Create New Project</h3>
            <form onSubmit={handleAddProject} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Project Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  placeholder="Quantum Microservice Engine"
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e: any) => setNewCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#030014] border border-white/10 text-white text-xs"
                >
                  <option value="Full-Stack">Full-Stack</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="AI / ML">AI / ML</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Description</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  required
                  rows={3}
                  placeholder="Summary of tech stack and architecture..."
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg glass-card text-xs text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-bold text-xs"
                >
                  Save Record
                </button>
              </div>
            </form>
          </GlassCard>
        </div>
      )}
    </div>
  );
};
