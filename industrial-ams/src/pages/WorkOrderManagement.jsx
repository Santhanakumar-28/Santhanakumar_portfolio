import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ClipboardList, Plus, ChevronDown, Filter, Search, CheckCircle, Clock, AlertTriangle, X } from 'lucide-react';

const STATUS_PIPELINE = ['open','progress','completed'];
const STATUS_LABELS = { open:'Open', progress:'In Progress', completed:'Completed' };
const STATUS_COLORS = {
  open: { bg:'rgba(245,158,11,0.1)', border:'rgba(245,158,11,0.2)', accent:'#F59E0B' },
  progress: { bg:'rgba(59,130,246,0.1)', border:'rgba(59,130,246,0.2)', accent:'#3B82F6' },
  completed: { bg:'rgba(16,185,129,0.1)', border:'rgba(16,185,129,0.2)', accent:'#10B981' },
};

function NewWOModal({ onClose, onSave, assets }) {
  const [form, setForm] = useState({ type:'Preventive', priority:'medium', assetId:'A001', desc:'', assignee:'', due:'' });
  const asset = assets.find(a=>a.id===form.assetId);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background:'rgba(0,0,0,0.7)', backdropFilter:'blur(8px)' }}>
      <div className="glass-strong rounded-3xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-white">Create Work Order</h3>
          <button onClick={onClose} style={{ color:'rgba(255,255,255,0.4)' }}><X size={18}/></button>
        </div>
        <div className="flex flex-col gap-3">
          <div>
            <label className="text-xs text-gray-400 block mb-1">Asset</label>
            <select value={form.assetId} onChange={e=>setForm({...form,assetId:e.target.value})} className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }}>
              {assets.map(a => <option key={a.id} value={a.id} style={{ background:'#09090B' }}>{a.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 block mb-1">Type</label>
              <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }}>
                <option style={{background:'#09090B'}}>Preventive</option>
                <option style={{background:'#09090B'}}>Corrective</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Priority</label>
              <select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})} className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }}>
                {['critical','high','medium','low'].map(p=><option key={p} value={p} style={{background:'#09090B'}}>{p}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1">Description</label>
            <textarea value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} rows={3}
              className="glass-input w-full px-3 py-2 text-sm resize-none" style={{ color:'#fff' }}
              placeholder="Describe the maintenance task…"/>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 block mb-1">Assignee</label>
              <input value={form.assignee} onChange={e=>setForm({...form,assignee:e.target.value})} className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }} placeholder="Technician name"/>
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Due Date</label>
              <input type="date" value={form.due} onChange={e=>setForm({...form,due:e.target.value})} className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff', colorScheme:'dark' }}/>
            </div>
          </div>
        </div>
        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="btn-glass flex-1 py-2.5 text-sm">Cancel</button>
          <button onClick={() => {
            if (!form.desc) return;
            onSave({
              id:`WO-${2409+Math.floor(Math.random()*100)}`,
              asset: form.assetId, assetName: assets.find(a=>a.id===form.assetId)?.name || form.assetId,
              type: form.type, priority: form.priority, status:'open',
              desc: form.desc, assignee: form.assignee || 'Unassigned',
              created: new Date().toISOString().split('T')[0],
              due: form.due || '2024-07-30', estimatedHours: 4,
            });
            onClose();
          }} className="btn-primary flex-1 py-2.5 text-sm font-bold">
            Create Work Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default function WorkOrderManagement() {
  const { workOrders, updateWorkOrderStatus, addWorkOrder, assets } = useApp();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);

  const filtered = workOrders.filter(wo => {
    const matchS = wo.assetName.toLowerCase().includes(search.toLowerCase()) || wo.id.toLowerCase().includes(search.toLowerCase());
    const matchSt = filterStatus === 'all' || wo.status === filterStatus;
    return matchS && matchSt;
  });

  const counts = { all: workOrders.length, open: workOrders.filter(w=>w.status==='open').length, progress: workOrders.filter(w=>w.status==='progress').length, completed: workOrders.filter(w=>w.status==='completed').length };

  return (
    <div className="flex flex-col gap-5">
      {showModal && <NewWOModal assets={assets} onClose={()=>setShowModal(false)} onSave={(wo)=>{ addWorkOrder(wo); }}/>}

      {/* Pipeline Overview */}
      <div className="grid grid-cols-3 gap-4">
        {STATUS_PIPELINE.map(s => {
          const c = STATUS_COLORS[s];
          return (
            <div key={s} className="glass rounded-2xl p-4" style={{ borderColor:c.border }}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color:'rgba(255,255,255,0.35)' }}>{STATUS_LABELS[s]}</span>
                <span className="text-xl font-black" style={{ color:c.accent }}>{counts[s]}</span>
              </div>
              <div className="h-1 rounded-full" style={{ background:c.border }}>
                <div className="h-full rounded-full" style={{ width:`${counts[s]/Math.max(1,counts.all)*100}%`, background:c.accent }}/>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters + New */}
      <div className="glass rounded-2xl p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color:'rgba(255,255,255,0.3)' }}/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search work orders…"
            className="glass-input w-full pl-8 pr-3 py-2 text-sm" style={{ color:'#fff' }}/>
        </div>
        <div className="flex gap-1">
          {['all','open','progress','completed'].map(s => (
            <button key={s} onClick={()=>setFilterStatus(s)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all"
              style={{ background: filterStatus===s?'rgba(34,211,238,0.12)':'rgba(255,255,255,0.05)', color: filterStatus===s?'#22D3EE':'rgba(255,255,255,0.45)', border: filterStatus===s?'1px solid rgba(34,211,238,0.25)':'1px solid transparent' }}>
              {s === 'all' ? `All (${counts.all})` : `${STATUS_LABELS[s]} (${counts[s]})`}
            </button>
          ))}
        </div>
        <button onClick={()=>setShowModal(true)} className="btn-primary px-4 py-2 text-xs font-bold flex items-center gap-1.5 ml-auto">
          <Plus size={13}/> New Work Order
        </button>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <table className="glass-table">
          <thead>
            <tr><th>WO ID</th><th>Asset</th><th>Type</th><th>Priority</th><th>Description</th><th>Assignee</th><th>Due</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {filtered.map(wo => {
              const prClass = wo.priority === 'critical'?'critical':wo.priority==='high'?'high':wo.priority==='medium'?'medium':'low';
              const stClass = wo.status==='completed'?'completed':wo.status==='progress'?'progress':'open';
              return (
                <tr key={wo.id}>
                  <td><span className="font-mono text-xs" style={{ color:'#22D3EE' }}>{wo.id}</span></td>
                  <td><span className="text-xs font-semibold text-white">{wo.assetName}</span></td>
                  <td><span className={`badge ${wo.type==='Preventive'?'badge-completed':'badge-amber'}`}>{wo.type}</span></td>
                  <td><span className={`badge badge-${prClass}`}>{wo.priority}</span></td>
                  <td><span className="text-xs max-w-xs truncate block" style={{ color:'rgba(255,255,255,0.5)', maxWidth:200 }}>{wo.desc}</span></td>
                  <td><span className="text-xs" style={{ color:'rgba(255,255,255,0.6)' }}>{wo.assignee}</span></td>
                  <td><span className="text-xs font-mono" style={{ color:'rgba(255,255,255,0.4)' }}>{wo.due}</span></td>
                  <td><span className={`badge badge-${stClass}`}>{wo.status}</span></td>
                  <td>
                    {wo.status !== 'completed' && (
                      <button onClick={() => updateWorkOrderStatus(wo.id, wo.status==='open'?'progress':'completed')}
                        className="text-xs px-2 py-1 rounded-lg transition-all"
                        style={{ background:'rgba(34,211,238,0.1)', color:'#22D3EE', border:'1px solid rgba(34,211,238,0.2)' }}>
                        {wo.status === 'open' ? 'Start' : 'Complete'}
                      </button>
                    )}
                    {wo.status === 'completed' && <CheckCircle size={14} style={{ color:'#10B981' }}/>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <ClipboardList size={32} style={{ color:'rgba(255,255,255,0.1)', margin:'0 auto 8px' }}/>
            <p className="text-xs" style={{ color:'rgba(255,255,255,0.3)' }}>No work orders match your filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
