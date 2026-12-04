import { useApp } from '../context/AppContext';
import { CheckCircle2, Wrench, Calendar, User, Clock, DollarSign } from 'lucide-react';

export default function MaintenanceHistory() {
  const { history } = useApp();

  return (
    <div className="flex flex-col gap-5">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label:'Total Records', value: history.length, color:'#22D3EE' },
          { label:'Preventive', value: history.filter(h=>h.type==='Preventive').length, color:'#10B981' },
          { label:'Corrective', value: history.filter(h=>h.type==='Corrective').length, color:'#F59E0B' },
          { label:'Total Cost', value: `₹${history.reduce((s,h)=>s+h.cost,0).toLocaleString()}`, color:'#8B5CF6' },
        ].map(s => (
          <div key={s.label} className="glass rounded-2xl p-4">
            <div className="text-xl font-black" style={{ color:s.color }}>{s.value}</div>
            <div className="text-xs mt-1" style={{ color:'rgba(255,255,255,0.4)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-6">Maintenance Timeline</h3>
        <div className="relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-3 top-0 bottom-0 w-px" style={{ background:'rgba(255,255,255,0.08)' }}/>
          {history.map((h, i) => (
            <div key={h.id} className="relative mb-8 last:mb-0">
              {/* Dot */}
              <div className="absolute -left-5 w-5 h-5 rounded-full flex items-center justify-center border-2 border-current"
                style={{
                  top:'2px',
                  background: h.type==='Preventive'?'rgba(16,185,129,0.2)':'rgba(245,158,11,0.2)',
                  borderColor: h.type==='Preventive'?'#10B981':'#F59E0B',
                  color: h.type==='Preventive'?'#10B981':'#F59E0B',
                }}>
                {h.type==='Preventive' ? <CheckCircle2 size={10}/> : <Wrench size={10}/>}
              </div>
              {/* Card */}
              <div className="glass-sm rounded-2xl p-4">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span className={`badge ${h.type==='Preventive'?'badge-completed':'badge-high'}`}>{h.type}</span>
                  <span className="text-xs font-mono" style={{ color:'rgba(255,255,255,0.3)' }}>{h.id}</span>
                  <span className="badge badge-completed">{h.status}</span>
                </div>
                <p className="text-sm font-bold text-white mb-1">{h.assetName}</p>
                <p className="text-xs mb-3" style={{ color:'rgba(255,255,255,0.5)' }}>{h.desc}</p>
                <div className="flex flex-wrap gap-4 text-xs" style={{ color:'rgba(255,255,255,0.35)' }}>
                  <span className="flex items-center gap-1"><Calendar size={10}/>{h.date}</span>
                  <span className="flex items-center gap-1"><User size={10}/>{h.technician}</span>
                  <span className="flex items-center gap-1"><Clock size={10}/>{h.duration}h</span>
                  <span className="flex items-center gap-1"><DollarSign size={10}/>₹{h.cost.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
