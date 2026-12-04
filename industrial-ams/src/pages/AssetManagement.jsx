import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Filter, Package, Thermometer, Activity, CheckCircle, AlertTriangle, Wrench } from 'lucide-react';

const STATUS_OPTS = ['all','running','idle','fault','maintenance','offline'];
const CAT_OPTS = ['All Categories','CNC Machine','Robotic Arm','Conveyor Belt','Compressor','Forklift','Hydraulic Press','Industrial Pump','PLC System','Generator'];

function HealthRing({ value, size = 44 }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const dash = (pct / 100) * circ;
  const color = value > 70 ? '#10B981' : value > 45 ? '#F59E0B' : '#EF4444';
  return (
    <svg width={size} height={size} style={{ transform:'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={5}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={5}
        strokeDasharray={`${dash} ${circ-dash}`} strokeLinecap="round"
        style={{ transition:'stroke-dasharray 1s ease, stroke 0.5s ease', filter:`drop-shadow(0 0 4px ${color})` }}/>
      <text x={size/2} y={size/2} dominantBaseline="middle" textAnchor="middle"
        style={{ transform:`rotate(90deg)`, transformOrigin:`${size/2}px ${size/2}px`, fill: color, fontSize:9, fontWeight:700, fontFamily:'Inter' }}>
        {Math.round(value)}%
      </text>
    </svg>
  );
}

function AssetCard({ asset }) {
  const navigate = useNavigate();
  const statusClass = asset.status === 'running' ? 'running' : asset.status === 'fault' ? 'fault' : asset.status === 'maintenance' ? 'maintenance' : 'idle';
  const ICONS = { 'CNC Machine':'⚙️','Robotic Arm':'🦾','Conveyor Belt':'📦','Compressor':'🌬️','Forklift':'🚜','Hydraulic Press':'🔩','Industrial Pump':'💧','PLC System':'🖥️','Generator':'⚡','Production Equipment':'🏭' };

  return (
    <div onClick={() => navigate(`/assets/${asset.id}`)}
      className="glass card-hover rounded-2xl p-4 cursor-pointer flex flex-col gap-3 relative overflow-hidden">
      {asset.status === 'fault' && (
        <div className="absolute inset-0 rounded-2xl pointer-events-none animate-pulse"
          style={{ border:'1px solid rgba(239,68,68,0.4)', boxShadow:'inset 0 0 20px rgba(239,68,68,0.08)' }}/>
      )}
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="text-2xl">{ICONS[asset.category] || '🏭'}</div>
        <span className={`badge badge-${statusClass}`}>{asset.status}</span>
      </div>
      {/* Name */}
      <div>
        <p className="font-bold text-white text-sm leading-tight">{asset.name}</p>
        <p className="text-xs mt-0.5" style={{ color:'rgba(255,255,255,0.4)' }}>{asset.id} · {asset.location}</p>
      </div>
      {/* Health Ring + Sensors */}
      <div className="flex items-center gap-3">
        <HealthRing value={asset.health} />
        <div className="flex flex-col gap-1 flex-1">
          <div className="flex justify-between text-xs">
            <span style={{ color:'rgba(255,255,255,0.4)' }}>Temp</span>
            <span className="font-semibold" style={{ color: asset.temp > 90 ? '#F87171':'rgba(255,255,255,0.7)' }}>
              {asset.temp}°C
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span style={{ color:'rgba(255,255,255,0.4)' }}>Vibration</span>
            <span className="font-semibold" style={{ color: asset.vibration > 5 ? '#F87171':'rgba(255,255,255,0.7)' }}>
              {asset.vibration} mm/s
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span style={{ color:'rgba(255,255,255,0.4)' }}>Runtime</span>
            <span className="font-semibold" style={{ color:'rgba(255,255,255,0.7)' }}>
              {asset.runtime.toLocaleString()}h
            </span>
          </div>
        </div>
      </div>
      {/* Technician */}
      <div className="flex items-center gap-2 pt-2 border-t" style={{ borderColor:'rgba(255,255,255,0.07)' }}>
        <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
          style={{ background:'linear-gradient(135deg,#8B5CF6,#3B82F6)' }}>
          {asset.technician.charAt(0)}
        </div>
        <span className="text-xs truncate" style={{ color:'rgba(255,255,255,0.45)' }}>{asset.technician}</span>
      </div>
    </div>
  );
}

export default function AssetManagement() {
  const { assets } = useApp();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [category, setCategory] = useState('All Categories');

  const filtered = assets.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === 'all' || a.status === status;
    const matchCat = category === 'All Categories' || a.category === category;
    return matchSearch && matchStatus && matchCat;
  });

  const counts = {
    total: assets.length,
    running: assets.filter(a=>a.status==='running').length,
    fault: assets.filter(a=>a.status==='fault').length,
    maintenance: assets.filter(a=>a.status==='maintenance').length,
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label:'Total Assets',   value: counts.total,       icon: Package,       color:'#22D3EE', bg:'rgba(34,211,238,0.1)' },
          { label:'Running',        value: counts.running,     icon: CheckCircle,   color:'#10B981', bg:'rgba(16,185,129,0.1)' },
          { label:'In Fault',       value: counts.fault,       icon: AlertTriangle, color:'#EF4444', bg:'rgba(239,68,68,0.1)' },
          { label:'In Maintenance', value: counts.maintenance, icon: Wrench,        color:'#8B5CF6', bg:'rgba(139,92,246,0.1)' },
        ].map(s => (
          <div key={s.label} className="glass rounded-2xl p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg }}>
              <s.icon size={16} style={{ color: s.color }}/>
            </div>
            <div>
              <div className="text-xl font-black text-white">{s.value}</div>
              <div className="text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="glass rounded-2xl p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color:'rgba(255,255,255,0.3)' }}/>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search assets…"
            className="glass-input w-full pl-8 pr-3 py-2 text-sm" style={{ color:'#fff' }}/>
        </div>
        <select value={category} onChange={e=>setCategory(e.target.value)}
          className="glass-input px-3 py-2 text-sm" style={{ color:'#fff', minWidth:160 }}>
          {CAT_OPTS.map(c => <option key={c} value={c} style={{ background:'#09090B' }}>{c}</option>)}
        </select>
        <div className="flex gap-1 flex-wrap">
          {STATUS_OPTS.map(s => (
            <button key={s} onClick={() => setStatus(s)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all"
              style={{
                background: status===s ? 'rgba(34,211,238,0.15)' : 'rgba(255,255,255,0.05)',
                color: status===s ? '#22D3EE' : 'rgba(255,255,255,0.5)',
                border: status===s ? '1px solid rgba(34,211,238,0.3)' : '1px solid transparent',
              }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filtered.map(a => <AssetCard key={a.id} asset={a}/>)}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16">
            <Package size={40} style={{ color:'rgba(255,255,255,0.15)', margin:'0 auto 12px' }}/>
            <p style={{ color:'rgba(255,255,255,0.3)' }}>No assets match your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
