import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowLeft, CheckCircle2, AlertTriangle, Wrench, Calendar, MapPin, User, Clock, DollarSign, Zap, ThumbsUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState } from 'react';

function HealthRing({ value, size = 80 }) {
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const dash = (pct / 100) * circ;
  const color = value > 70 ? '#10B981' : value > 45 ? '#F59E0B' : '#EF4444';
  return (
    <svg width={size} height={size} style={{ transform:'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={7}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={7}
        strokeDasharray={`${dash} ${circ-dash}`} strokeLinecap="round"
        style={{ transition:'stroke-dasharray 1s ease', filter:`drop-shadow(0 0 6px ${color})` }}/>
      <text x={size/2} y={size/2-6} dominantBaseline="middle" textAnchor="middle"
        style={{ transform:`rotate(90deg)`, transformOrigin:`${size/2}px ${size/2}px`, fill:'#fff', fontSize:14, fontWeight:800, fontFamily:'Inter' }}>
        {Math.round(value)}%
      </text>
      <text x={size/2} y={size/2+10} dominantBaseline="middle" textAnchor="middle"
        style={{ transform:`rotate(90deg)`, transformOrigin:`${size/2}px ${size/2}px`, fill:'rgba(255,255,255,0.4)', fontSize:8, fontFamily:'Inter' }}>
        HEALTH
      </text>
    </svg>
  );
}

const GlassTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-xl text-xs" style={{ background:'rgba(9,9,11,0.95)',border:'1px solid rgba(255,255,255,0.12)' }}>
      <p className="font-semibold text-white mb-1">{label}</p>
      {payload.map((p,i) => <p key={i} style={{ color:p.color }}>{p.name}: {p.value}</p>)}
    </div>
  );
};

export default function AssetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { assets, resolveMaintenanceAction, workOrders, history, addToast } = useApp();
  const asset = assets.find(a => a.id === id);
  const [activeTab, setActiveTab] = useState('overview');
  const [resolving, setResolving] = useState(false);

  if (!asset) return (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <AlertTriangle size={40} style={{ color:'rgba(255,255,255,0.2)' }}/>
      <p style={{ color:'rgba(255,255,255,0.4)' }}>Asset not found</p>
      <button onClick={() => navigate('/assets')} className="btn-glass px-4 py-2 text-sm">Back to Assets</button>
    </div>
  );

  const isFaulty = asset.status === 'fault' || asset.status === 'maintenance';
  const assetWO = workOrders.filter(wo => wo.asset === id);
  const assetHistory = history.filter(h => h.asset === id);
  const statusClass = asset.status === 'running' ? 'running' : asset.status === 'fault' ? 'fault' : asset.status === 'maintenance' ? 'maintenance' : 'idle';

  // Simulated trend data for this asset
  const trendData = Array.from({length:14}, (_,i) => ({
    day: `D-${13-i}`,
    health: Math.max(asset.health - 25, Math.min(100, asset.health + (Math.random()-0.5)*20 + (i-7)*0.5)),
    temp: asset.temp + (Math.random()-0.5)*12,
    vibration: asset.vibration + (Math.random()-0.5)*1.5,
  }));

  const handleResolve = async () => {
    setResolving(true);
    await new Promise(r => setTimeout(r, 1500));
    resolveMaintenanceAction(id, assetWO.find(w=>w.status==='open'||w.status==='progress')?.id);
    setResolving(false);
  };

  const TABS = [
    { id:'overview', label:'Overview' },
    { id:'history', label:`History (${assetHistory.length})` },
    { id:'workorders', label:`Work Orders (${assetWO.length})` },
    { id:'analytics', label:'Analytics' },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Back */}
      <button onClick={() => navigate('/assets')}
        className="flex items-center gap-2 text-sm w-fit transition-colors"
        style={{ color:'rgba(255,255,255,0.45)' }}>
        <ArrowLeft size={14}/> Back to Assets
      </button>

      {/* Hero Card */}
      <div className="glass rounded-3xl p-6 relative overflow-hidden">
        {isFaulty && (
          <div className="absolute inset-0 pointer-events-none rounded-3xl animate-pulse"
            style={{ border:`1px solid ${asset.status==='fault'?'rgba(239,68,68,0.4)':'rgba(139,92,246,0.4)'}`,
              background: asset.status==='fault'?'rgba(239,68,68,0.03)':'rgba(139,92,246,0.03)' }}/>
        )}
        {/* Bg glow */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20 pointer-events-none"
          style={{ background:`radial-gradient(circle, ${asset.status==='running'?'rgba(16,185,129,0.3)':asset.status==='fault'?'rgba(239,68,68,0.3)':'rgba(139,92,246,0.3)'}, transparent 70%)`, filter:'blur(40px)', transform:'translate(30%,-30%)' }}/>

        <div className="flex flex-wrap gap-6 items-center relative">
          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)' }}>
            {{'CNC Machine':'⚙️','Robotic Arm':'🦾','Conveyor Belt':'📦','Compressor':'🌬️','Forklift':'🚜','Hydraulic Press':'🔩','Industrial Pump':'💧','PLC System':'🖥️','Generator':'⚡'}[asset.category]||'🏭'}
          </div>
          {/* Info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap mb-1">
              <h2 className="text-xl font-black text-white">{asset.name}</h2>
              <span className={`badge badge-${statusClass}`}>{asset.status}</span>
              <span className="text-xs px-2 py-0.5 rounded-lg" style={{ background:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.4)' }}>{asset.id}</span>
            </div>
            <p className="text-sm mb-2" style={{ color:'rgba(255,255,255,0.45)' }}>{asset.model}</p>
            <div className="flex flex-wrap gap-4 text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>
              <span className="flex items-center gap-1"><MapPin size={11}/>{asset.location}</span>
              <span className="flex items-center gap-1"><User size={11}/>{asset.technician}</span>
              <span className="flex items-center gap-1"><Calendar size={11}/>Next PM: {asset.nextMaint}</span>
              <span className="flex items-center gap-1"><Clock size={11}/>{asset.runtime.toLocaleString()}h runtime</span>
            </div>
          </div>
          {/* Health Ring */}
          <HealthRing value={asset.health} size={80}/>
          {/* Resolve Button */}
          {isFaulty && (
            <button onClick={handleResolve} disabled={resolving}
              className="btn-primary px-5 py-3 text-sm font-bold flex items-center gap-2 flex-shrink-0"
              style={{ background:'linear-gradient(135deg,#10B981,#22D3EE)', opacity: resolving ? 0.7 : 1 }}>
              {resolving ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/> Resolving…</>
              ) : (
                <><ThumbsUp size={14}/> Mark Maintenance Solved</>
              )}
            </button>
          )}
        </div>

        {/* Live Sensor Strip */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mt-5 pt-5 border-t" style={{ borderColor:'rgba(255,255,255,0.07)' }}>
          {[
            { label:'Temperature', value:`${asset.temp}°C`, alert: asset.temp > 90, color:'#F59E0B' },
            { label:'Vibration', value:`${asset.vibration} mm/s`, alert: asset.vibration > 5, color:'#3B82F6' },
            { label:'Runtime (hrs)', value: asset.runtime.toLocaleString(), color:'#22D3EE' },
            { label:'Install Year', value: asset.year, color:'#8B5CF6' },
            { label:'Asset Value', value:`₹${(asset.cost/100000).toFixed(1)}L`, color:'#10B981' },
            { label:'Last Maint.', value: asset.lastMaint, color:'#A78BFA' },
          ].map(s => (
            <div key={s.label} className="glass-sm rounded-xl p-3">
              <div className="text-xs mb-1" style={{ color:'rgba(255,255,255,0.35)' }}>{s.label}</div>
              <div className="text-sm font-bold" style={{ color: s.alert ? '#F87171' : s.color }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-2xl" style={{ background:'rgba(255,255,255,0.04)', width:'fit-content' }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: activeTab===t.id ? 'rgba(34,211,238,0.12)' : 'transparent',
              color: activeTab===t.id ? '#22D3EE' : 'rgba(255,255,255,0.45)',
              border: activeTab===t.id ? '1px solid rgba(34,211,238,0.2)' : '1px solid transparent',
            }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white mb-4">Technical Specifications</h3>
            {[
              ['Category', asset.category], ['Model', asset.model],
              ['Location', asset.location], ['Install Year', asset.year],
              ['Asset ID', asset.id], ['Assigned Tech', asset.technician],
              ['Asset Value', `₹${asset.cost.toLocaleString()}`],
            ].map(([k,v]) => (
              <div key={k} className="flex justify-between items-center py-2.5 border-b" style={{ borderColor:'rgba(255,255,255,0.05)' }}>
                <span className="text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>{k}</span>
                <span className="text-xs font-semibold text-white">{v}</span>
              </div>
            ))}
          </div>
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white mb-4">Live Performance (14 Days)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="gHealth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)"/>
                <XAxis dataKey="day" tick={{ fill:'rgba(255,255,255,0.35)',fontSize:9 }} tickLine={false} axisLine={false}/>
                <YAxis domain={[0,100]} tick={{ fill:'rgba(255,255,255,0.35)',fontSize:9 }} tickLine={false} axisLine={false}/>
                <Tooltip content={<GlassTooltip/>}/>
                <Area type="monotone" dataKey="health" name="Health%" stroke="#10B981" fill="url(#gHealth)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">Maintenance History</h3>
          {assetHistory.length === 0 ? (
            <p className="text-sm text-center py-8" style={{ color:'rgba(255,255,255,0.3)' }}>No maintenance records yet</p>
          ) : assetHistory.map((h,i) => (
            <div key={h.id} className="flex gap-4 items-start mb-5 last:mb-0">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: h.type==='Preventive'?'rgba(16,185,129,0.15)':'rgba(245,158,11,0.15)' }}>
                  {h.type==='Preventive' ? <CheckCircle2 size={14} style={{ color:'#10B981' }}/> : <Wrench size={14} style={{ color:'#F59E0B' }}/>}
                </div>
                {i < assetHistory.length-1 && <div className="w-px flex-1 mt-1" style={{ background:'rgba(255,255,255,0.08)', minHeight:24 }}/>}
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-xs font-bold text-white">{h.type} Maintenance</span>
                  <span className="badge badge-completed">Completed</span>
                </div>
                <p className="text-xs mb-1" style={{ color:'rgba(255,255,255,0.5)' }}>{h.desc}</p>
                <div className="flex gap-3 text-xs" style={{ color:'rgba(255,255,255,0.3)' }}>
                  <span><Calendar size={9} className="inline mr-1"/>{h.date}</span>
                  <span><User size={9} className="inline mr-1"/>{h.technician}</span>
                  <span><Clock size={9} className="inline mr-1"/>{h.duration}h</span>
                  <span><DollarSign size={9} className="inline mr-1"/>₹{h.cost.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'workorders' && (
        <div className="flex flex-col gap-3">
          {assetWO.length === 0 ? (
            <div className="glass rounded-2xl p-8 text-center">
              <p style={{ color:'rgba(255,255,255,0.3)' }}>No work orders for this asset</p>
            </div>
          ) : assetWO.map(wo => {
            const stClass = wo.status === 'completed' ? 'completed' : wo.status === 'progress' ? 'progress' : 'open';
            return (
              <div key={wo.id} className="glass rounded-2xl p-4 flex items-center gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono font-bold" style={{ color:'#22D3EE' }}>{wo.id}</span>
                    <span className={`badge badge-${stClass}`}>{wo.status}</span>
                    <span className={`badge badge-${wo.priority}`}>{wo.priority}</span>
                  </div>
                  <p className="text-sm font-semibold text-white mb-1">{wo.desc}</p>
                  <p className="text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>Assigned: {wo.assignee} · Due: {wo.due}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white mb-4">Temperature Trend</h3>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="gTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.3}/>
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)"/>
                <XAxis dataKey="day" tick={{ fill:'rgba(255,255,255,0.35)',fontSize:9 }} tickLine={false} axisLine={false}/>
                <YAxis tick={{ fill:'rgba(255,255,255,0.35)',fontSize:9 }} tickLine={false} axisLine={false}/>
                <Tooltip content={<GlassTooltip/>}/>
                <Area type="monotone" dataKey="temp" name="Temp °C" stroke="#F59E0B" fill="url(#gTemp)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="glass rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white mb-4">Vibration Trend</h3>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="gVib" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)"/>
                <XAxis dataKey="day" tick={{ fill:'rgba(255,255,255,0.35)',fontSize:9 }} tickLine={false} axisLine={false}/>
                <YAxis tick={{ fill:'rgba(255,255,255,0.35)',fontSize:9 }} tickLine={false} axisLine={false}/>
                <Tooltip content={<GlassTooltip/>}/>
                <Area type="monotone" dataKey="vibration" name="Vibration mm/s" stroke="#8B5CF6" fill="url(#gVib)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
