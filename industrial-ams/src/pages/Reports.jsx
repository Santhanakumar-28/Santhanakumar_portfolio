import { useState } from 'react';
import { FileText, Download, BarChart2, Clock, Calendar, CheckCircle } from 'lucide-react';

const TEMPLATES = [
  { id:1, name:'Monthly Maintenance Report', desc:'Full PM/CM summary, costs, and KPIs for the month', icon:'📋', color:'rgba(34,211,238,0.1)', accent:'#22D3EE' },
  { id:2, name:'Asset Health Report', desc:'Health scores, sensor data, and condition assessment', icon:'💚', color:'rgba(16,185,129,0.1)', accent:'#10B981' },
  { id:3, name:'Downtime Analysis', desc:'Root causes, asset ranking, cost-of-downtime analysis', icon:'📉', color:'rgba(239,68,68,0.1)', accent:'#EF4444' },
  { id:4, name:'Work Order Summary', desc:'All WOs by status, type, priority, and technician', icon:'📝', color:'rgba(139,92,246,0.1)', accent:'#8B5CF6' },
  { id:5, name:'Technician Performance', desc:'Tasks completed, avg MTTR, SLA compliance per tech', icon:'👨‍🔧', color:'rgba(245,158,11,0.1)', accent:'#F59E0B' },
  { id:6, name:'MTTR & MTBF Report', desc:'Reliability metrics and failure rate analysis', icon:'⏱️', color:'rgba(59,130,246,0.1)', accent:'#3B82F6' },
];

export default function Reports() {
  const [selected, setSelected] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  const generate = async () => {
    if (!selected) return;
    setGenerating(true);
    setProgress(0);
    setDone(false);
    for (let i = 1; i <= 20; i++) {
      await new Promise(r => setTimeout(r, 80));
      setProgress(i * 5);
    }
    setGenerating(false);
    setDone(true);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="glass rounded-2xl p-5 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background:'linear-gradient(135deg,#8B5CF6,#3B82F6)' }}>
          <FileText size={18} color="#fff"/>
        </div>
        <div>
          <h2 className="text-sm font-bold text-white">Report Generator</h2>
          <p className="text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>Select a template, configure parameters, and export in PDF/Excel/CSV</p>
        </div>
      </div>

      {/* Templates */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3">Report Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TEMPLATES.map(t => (
            <div key={t.id} onClick={() => { setSelected(t.id); setDone(false); }}
              className="glass card-hover rounded-2xl p-4 cursor-pointer relative overflow-hidden"
              style={{ border: selected===t.id ? `1px solid ${t.accent}` : '1px solid rgba(255,255,255,0.08)' }}>
              {selected===t.id && (
                <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{ background: t.color }}/>
              )}
              <div className="relative">
                <div className="text-2xl mb-3">{t.icon}</div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  {selected===t.id && <CheckCircle size={14} style={{ color: t.accent }}/>}
                </div>
                <p className="text-xs" style={{ color:'rgba(255,255,255,0.45)' }}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Config + Generate */}
      {selected && (
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">Configure Report</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div>
              <label className="text-xs text-gray-400 block mb-1">Date From</label>
              <input type="date" className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff', colorScheme:'dark' }}
                defaultValue="2024-07-01"/>
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Date To</label>
              <input type="date" className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff', colorScheme:'dark' }}
                defaultValue="2024-07-31"/>
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Plant / Location</label>
              <select className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }}>
                <option style={{background:'#09090B'}}>All Plants</option>
                <option style={{background:'#09090B'}}>Plant A</option>
                <option style={{background:'#09090B'}}>Plant B</option>
                <option style={{background:'#09090B'}}>Plant C</option>
              </select>
            </div>
          </div>

          {/* Generate Button */}
          <button onClick={generate} disabled={generating}
            className="btn-primary px-6 py-2.5 text-sm font-bold flex items-center gap-2"
            style={{ opacity: generating?0.8:1 }}>
            {generating ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>Generating…</>
            ) : done ? (
              <><CheckCircle size={15}/>Report Ready!</>
            ) : (
              <><BarChart2 size={15}/>Generate Report</>
            )}
          </button>

          {/* Progress Bar */}
          {generating && (
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1" style={{ color:'rgba(255,255,255,0.4)' }}>
                <span>Generating…</span><span>{progress}%</span>
              </div>
              <div className="h-2 rounded-full" style={{ background:'rgba(255,255,255,0.08)' }}>
                <div className="h-full rounded-full transition-all duration-200"
                  style={{ width:`${progress}%`, background:'linear-gradient(90deg,#22D3EE,#3B82F6)' }}/>
              </div>
            </div>
          )}

          {/* Export Buttons */}
          {done && (
            <div className="mt-4 flex flex-wrap gap-3">
              {['PDF', 'Excel', 'CSV'].map(fmt => (
                <button key={fmt} className="btn-glass px-4 py-2 text-xs flex items-center gap-1.5 font-semibold">
                  <Download size={12}/> Download {fmt}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
