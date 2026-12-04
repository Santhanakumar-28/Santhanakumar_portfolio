import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ThumbsUp, Clock, TrendingUp, Zap, ChevronRight } from 'lucide-react';

export default function BreakdownReporting() {
  const { breakdowns, setBreakdowns, assets, resolveMaintenanceAction, addToast } = useApp();
  const navigate = useNavigate();
  const [resolving, setResolving] = useState(null);

  const faultAssets = assets.filter(a => a.status === 'fault' || a.status === 'maintenance');
  const activeBreakdowns = breakdowns.filter(b => !b.resolved);
  const resolvedBreakdowns = breakdowns.filter(b => b.resolved);

  const handleResolve = async (bd) => {
    setResolving(bd.id);
    await new Promise(r => setTimeout(r, 1600));
    resolveMaintenanceAction(bd.asset);
    setBreakdowns(prev => prev.map(b => b.id === bd.id ? { ...b, resolved: true } : b));
    setResolving(null);
  };

  const SEV_CLASS = { critical:'rose', high:'amber', medium:'blue', low:'emerald' };

  return (
    <div className="flex flex-col gap-5">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label:'Active Breakdowns', value: activeBreakdowns.length, color:'#EF4444', bg:'rgba(239,68,68,0.1)' },
          { label:'Resolved Today',    value: resolvedBreakdowns.length, color:'#10B981', bg:'rgba(16,185,129,0.1)' },
          { label:'Avg Downtime (h)',  value: (breakdowns.reduce((s,b)=>s+b.downtime,0)/Math.max(1,breakdowns.length)).toFixed(1), color:'#F59E0B', bg:'rgba(245,158,11,0.1)' },
          { label:'Total Cost Est.',   value: `₹${(activeBreakdowns.length*35000).toLocaleString()}`, color:'#8B5CF6', bg:'rgba(139,92,246,0.1)' },
        ].map(s => (
          <div key={s.label} className="glass rounded-2xl p-4">
            <div className="text-2xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs mt-1" style={{ color:'rgba(255,255,255,0.4)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Live Fault Assets Banner */}
      {faultAssets.length > 0 && (
        <div className="glass rounded-2xl p-4 border" style={{ borderColor:'rgba(239,68,68,0.3)', background:'rgba(239,68,68,0.05)' }}>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={16} style={{ color:'#EF4444' }} className="animate-pulse"/>
            <span className="text-sm font-bold text-white">{faultAssets.length} Asset(s) Currently in Fault / Maintenance</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {faultAssets.map(a => (
              <button key={a.id} onClick={() => navigate(`/assets/${a.id}`)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all hover:scale-105"
                style={{ background:'rgba(239,68,68,0.12)', border:'1px solid rgba(239,68,68,0.25)', color:'#F87171' }}>
                <span className="status-dot fault"/>
                {a.name}
                <ChevronRight size={10}/>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Active Breakdowns */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3">Active Breakdowns</h3>
        <div className="flex flex-col gap-3">
          {activeBreakdowns.length === 0 ? (
            <div className="glass rounded-2xl p-8 text-center">
              <div className="text-2xl mb-2">✅</div>
              <p className="text-sm font-semibold text-white">No active breakdowns!</p>
              <p className="text-xs mt-1" style={{ color:'rgba(255,255,255,0.35)' }}>All systems are running normally</p>
            </div>
          ) : activeBreakdowns.map(bd => {
            const sev = bd.severity;
            const badgeClass = `badge-${SEV_CLASS[sev]||'rose'}`;
            const isReso = resolving === bd.id;
            return (
              <div key={bd.id} className="glass rounded-2xl p-5 flex items-center gap-5 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                  style={{ background: sev==='critical'?'#EF4444':sev==='high'?'#F59E0B':'#3B82F6' }}/>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background:`rgba(${sev==='critical'?'239,68,68':sev==='high'?'245,158,11':'59,130,246'},0.12)` }}>
                  <AlertTriangle size={18} style={{ color: sev==='critical'?'#F87171':sev==='high'?'#FBBF24':'#60A5FA' }}/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-xs font-mono font-bold" style={{ color:'#22D3EE' }}>{bd.id}</span>
                    <span className={`badge ${badgeClass}`}>{bd.severity}</span>
                  </div>
                  <p className="text-sm font-bold text-white mb-1">{bd.assetName}</p>
                  <p className="text-xs" style={{ color:'rgba(255,255,255,0.5)' }}>{bd.cause}</p>
                  <div className="flex gap-3 mt-1 text-xs" style={{ color:'rgba(255,255,255,0.3)' }}>
                    <span><Clock size={9} className="inline mr-1"/>{bd.date}</span>
                    <span><TrendingUp size={9} className="inline mr-1"/>{bd.downtime}h downtime</span>
                    <span>Est. Cost: ₹{(bd.downtime * 8500).toLocaleString()}</span>
                  </div>
                </div>
                {/* Action Buttons */}
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button onClick={() => navigate(`/assets/${bd.asset}`)} className="btn-glass px-3 py-2 text-xs">
                    View Asset
                  </button>
                  <button onClick={() => handleResolve(bd)} disabled={isReso}
                    className="btn-primary px-3 py-2 text-xs font-bold flex items-center gap-1.5"
                    style={{ background:'linear-gradient(135deg,#10B981,#22D3EE)', opacity: isReso?0.7:1 }}>
                    {isReso ? (
                      <><div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Resolving</>
                    ) : (
                      <><ThumbsUp size={11}/>Mark Solved</>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Resolved */}
      {resolvedBreakdowns.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-white mb-3">Resolved Breakdowns</h3>
          <div className="flex flex-col gap-2">
            {resolvedBreakdowns.map(bd => (
              <div key={bd.id} className="glass-sm rounded-2xl p-4 flex items-center gap-4 opacity-60">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background:'rgba(16,185,129,0.12)' }}>
                  <ThumbsUp size={14} style={{ color:'#10B981' }}/>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-bold text-white">{bd.assetName}</span>
                    <span className="badge badge-completed">Resolved</span>
                  </div>
                  <p className="text-xs" style={{ color:'rgba(255,255,255,0.35)' }}>{bd.cause} · {bd.date}</p>
                </div>
                <span className="text-xs" style={{ color:'rgba(255,255,255,0.25)' }}>{bd.downtime}h</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
