import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ThumbsUp, AlertTriangle, Clock, Wrench, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const COLS = ['critical','high','medium','low'];
const COL_STYLES = {
  critical: { color:'#F87171', bg:'rgba(239,68,68,0.08)', border:'rgba(239,68,68,0.2)', header:'rgba(239,68,68,0.15)' },
  high:     { color:'#FBBF24', bg:'rgba(245,158,11,0.08)', border:'rgba(245,158,11,0.2)', header:'rgba(245,158,11,0.15)' },
  medium:   { color:'#60A5FA', bg:'rgba(59,130,246,0.08)', border:'rgba(59,130,246,0.2)', header:'rgba(59,130,246,0.15)' },
  low:      { color:'#34D399', bg:'rgba(16,185,129,0.08)', border:'rgba(16,185,129,0.2)', header:'rgba(16,185,129,0.15)' },
};

export default function CorrectiveMaintenance() {
  const { workOrders, updateWorkOrderStatus, resolveMaintenanceAction, assets, addToast } = useApp();
  const navigate = useNavigate();
  const [resolving, setResolving] = useState(null);

  // Only show corrective + open/progress
  const cmOrders = workOrders.filter(w => w.type === 'Corrective' && w.status !== 'completed');

  const handleResolve = async (wo) => {
    setResolving(wo.id);
    await new Promise(r => setTimeout(r, 1500));
    updateWorkOrderStatus(wo.id, 'completed');
    resolveMaintenanceAction(wo.asset, wo.id);
    setResolving(null);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="glass rounded-2xl p-4 flex items-center gap-4">
        <Wrench size={20} style={{ color:'#22D3EE' }}/>
        <div className="flex-1">
          <h2 className="text-sm font-bold text-white">Corrective Maintenance — Priority Board</h2>
          <p className="text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>Resolve faults and return assets to normal operation</p>
        </div>
        <div className="flex gap-3 text-xs">
          <span style={{ color:'rgba(255,255,255,0.4)' }}>Active CM Tasks:</span>
          <span className="font-bold" style={{ color:'#F87171' }}>{cmOrders.length}</span>
        </div>
      </div>

      {/* Kanban-style columns */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {COLS.map(priority => {
          const col = COL_STYLES[priority];
          const colTasks = cmOrders.filter(w => w.priority === priority);
          return (
            <div key={priority} className="rounded-2xl overflow-hidden"
              style={{ background: col.bg, border:`1px solid ${col.border}` }}>
              {/* Column Header */}
              <div className="px-4 py-3 flex items-center justify-between" style={{ background: col.header }}>
                <span className="text-xs font-bold uppercase tracking-widest" style={{ color:col.color }}>
                  {priority}
                </span>
                <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: col.color, color:'#000' }}>
                  {colTasks.length}
                </span>
              </div>
              {/* Cards */}
              <div className="p-3 flex flex-col gap-2 min-h-32">
                {colTasks.length === 0 ? (
                  <div className="text-center py-6">
                    <p className="text-xs" style={{ color:'rgba(255,255,255,0.2)' }}>No {priority} tasks</p>
                  </div>
                ) : colTasks.map(wo => {
                  const isReso = resolving === wo.id;
                  const elapsed = Math.round((new Date() - new Date(wo.created)) / 3600000);
                  return (
                    <div key={wo.id} className="rounded-xl p-3 flex flex-col gap-2"
                      style={{ background:'rgba(9,9,11,0.5)', border:'1px solid rgba(255,255,255,0.07)' }}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono" style={{ color:'#22D3EE' }}>{wo.id}</span>
                        <span className={`badge badge-${wo.status==='progress'?'progress':'open'}`}>{wo.status}</span>
                      </div>
                      <p className="text-xs font-bold text-white leading-tight">{wo.assetName}</p>
                      <p className="text-xs leading-snug" style={{ color:'rgba(255,255,255,0.45)' }}>{wo.desc}</p>
                      <div className="flex items-center gap-1 text-xs" style={{ color:'rgba(255,255,255,0.3)' }}>
                        <User size={9}/> {wo.assignee}
                      </div>
                      <div className="flex items-center gap-1 text-xs" style={{ color: elapsed > 24?'#F87171':'rgba(255,255,255,0.3)' }}>
                        <Clock size={9}/> {elapsed}h elapsed
                      </div>
                      {/* Actions */}
                      <div className="flex gap-1.5 mt-1">
                        <button onClick={() => navigate(`/assets/${wo.asset}`)} className="btn-glass flex-1 py-1.5 text-xs">
                          View
                        </button>
                        <button onClick={() => handleResolve(wo)} disabled={isReso}
                          className="flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1 transition-all"
                          style={{ background:'linear-gradient(135deg,#10B981,#22D3EE)', color:'#fff', opacity: isReso?0.7:1 }}>
                          {isReso ? <div className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin"/> : <ThumbsUp size={10}/>}
                          Solved
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Completed today */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">Recently Resolved</h3>
        <div className="flex flex-col gap-2">
          {workOrders.filter(w=>w.status==='completed').map(wo => (
            <div key={wo.id} className="flex items-center gap-3 opacity-60">
              <ThumbsUp size={14} style={{ color:'#10B981', flexShrink:0 }}/>
              <span className="text-xs font-semibold text-white">{wo.id}</span>
              <span className="text-xs flex-1 truncate" style={{ color:'rgba(255,255,255,0.4)' }}>{wo.assetName} — {wo.desc}</span>
              <span className="badge badge-completed">Done</span>
            </div>
          ))}
          {workOrders.filter(w=>w.status==='completed').length === 0 && (
            <p className="text-xs" style={{ color:'rgba(255,255,255,0.3)' }}>No completed tasks yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
