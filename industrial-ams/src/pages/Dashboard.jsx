import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import {
  Package, Activity, Wrench, ClipboardList, Heart, Gauge, Clock, BarChart2,
  TrendingDown, DollarSign, RefreshCw, AlertTriangle, CheckCircle, ArrowUpRight,
  ArrowDownRight, Thermometer, Zap
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useEffect, useRef, useState } from 'react';

// ─── Animated Counter ─────────────────────────────────────────────
function AnimCounter({ value, decimals = 0, prefix = '', suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const prev = useRef(0);

  useEffect(() => {
    const start = prev.current;
    const end = value;
    const dur = 600;
    const startTime = performance.now();
    const frame = (now) => {
      const t = Math.min((now - startTime) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const cur = start + (end - start) * ease;
      setDisplay(parseFloat(cur.toFixed(decimals)));
      if (t < 1) requestAnimationFrame(frame);
      else prev.current = end;
    };
    requestAnimationFrame(frame);
  }, [value, decimals]);

  return <span>{prefix}{display.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>;
}

// ─── KPI Card ─────────────────────────────────────────────────────
function KPICard({ icon: Icon, label, value, decimals, prefix, suffix, sub, color, trend, sparkData }) {
  const colors = {
    cyan: { accent: '#22D3EE', glow: 'rgba(34,211,238,0.15)', grad: 'linear-gradient(135deg,#22D3EE,#0EA5E9)' },
    blue: { accent: '#3B82F6', glow: 'rgba(59,130,246,0.15)', grad: 'linear-gradient(135deg,#3B82F6,#6366F1)' },
    purple: { accent: '#8B5CF6', glow: 'rgba(139,92,246,0.15)', grad: 'linear-gradient(135deg,#8B5CF6,#EC4899)' },
    emerald: { accent: '#10B981', glow: 'rgba(16,185,129,0.15)', grad: 'linear-gradient(135deg,#10B981,#22D3EE)' },
    amber: { accent: '#F59E0B', glow: 'rgba(245,158,11,0.15)', grad: 'linear-gradient(135deg,#F59E0B,#EF4444)' },
    rose: { accent: '#EF4444', glow: 'rgba(239,68,68,0.15)', grad: 'linear-gradient(135deg,#EF4444,#F97316)' },
  };
  const c = colors[color] || colors.cyan;

  return (
    <div className="glass card-hover p-5 flex flex-col gap-3 relative overflow-hidden" style={{ minHeight: 130 }}>
      <div className="absolute inset-0 opacity-30 rounded-2xl pointer-events-none"
        style={{ background: `radial-gradient(circle at 80% 20%, ${c.glow}, transparent 60%)` }} />
      <div className="flex items-start justify-between">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: c.grad, boxShadow: `0 4px 14px ${c.glow}` }}>
          <Icon size={16} color="#fff" />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-0.5 text-xs font-semibold ${trend >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {trend >= 0 ? <ArrowUpRight size={12}/> : <ArrowDownRight size={12}/>}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div>
        <div className="text-2xl font-black text-white leading-tight">
          <AnimCounter value={value} decimals={decimals || 0} prefix={prefix || ''} suffix={suffix || ''} />
        </div>
        <div className="text-xs font-medium mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>{label}</div>
        {sub && <div className="text-xs mt-1" style={{ color: c.accent }}>{sub}</div>}
      </div>
      {/* Sparkline */}
      {sparkData && (
        <div className="h-8 -mx-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparkData}>
              <Line type="monotone" dataKey="v" stroke={c.accent} strokeWidth={1.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

// ─── Custom Tooltip ───────────────────────────────────────────────
const GlassTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-xl text-xs" style={{ background:'rgba(9,9,11,0.95)',border:'1px solid rgba(255,255,255,0.12)',backdropFilter:'blur(16px)' }}>
      <p className="font-semibold text-white mb-1">{label}</p>
      {payload.map((p,i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</p>
      ))}
    </div>
  );
};

// ─── Status Row ───────────────────────────────────────────────────
function LiveStatusRow({ asset }) {
  const navigate = useNavigate();
  const healthColor = asset.health > 70 ? '#10B981' : asset.health > 45 ? '#F59E0B' : '#EF4444';
  const statusClass = asset.status === 'running' ? 'running' : asset.status === 'fault' ? 'fault' : asset.status === 'maintenance' ? 'maintenance' : 'idle';

  return (
    <tr className="cursor-pointer" onClick={() => navigate(`/assets/${asset.id}`)}>
      <td>
        <div className="flex items-center gap-2">
          <span className={`status-dot ${statusClass}`} />
          <span className="font-medium text-white text-xs">{asset.name}</span>
        </div>
      </td>
      <td><span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{asset.category}</span></td>
      <td>
        <div className="flex items-center gap-1.5">
          <div className="w-16 h-1.5 rounded-full" style={{ background:'rgba(255,255,255,0.08)' }}>
            <div className="h-full rounded-full transition-all duration-700" style={{ width:`${asset.health}%`, background: healthColor }} />
          </div>
          <span className="text-xs font-semibold" style={{ color: healthColor }}>{Math.round(asset.health)}%</span>
        </div>
      </td>
      <td><span className="text-xs font-mono" style={{ color: asset.temp > 90 ? '#F87171' : 'rgba(255,255,255,0.6)' }}>{asset.temp}°C</span></td>
      <td><span className={`badge badge-${statusClass} text-xs`}>{asset.status}</span></td>
    </tr>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────
export default function Dashboard() {
  const { liveKPI, assets, liveChartData, workOrders, history } = useApp();
  const navigate = useNavigate();
  const running = assets.filter(a => a.status === 'running').length;
  const faults  = assets.filter(a => a.status === 'fault').length;
  const maint   = assets.filter(a => a.status === 'maintenance').length;

  const sparkBase = Array.from({length:8},(_,i) => ({ v: Math.round(Math.random()*20+70) }));
  const COLORS = ['#EF4444','#F59E0B','#3B82F6','#10B981','#8B5CF6'];

  return (
    <div className="flex flex-col gap-6">
      {/* Row 1: KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard icon={Package}    label="Total Assets"       value={liveKPI.totalAssets}  color="cyan"    sub={`${running} running`} sparkData={sparkBase}/>
        <KPICard icon={Activity}   label="Active Machines"    value={running}              color="emerald" trend={2.1} sub="Live count"/>
        <KPICard icon={Wrench}     label="Running Maint."     value={liveKPI.runningMaint} color="amber"   sub={`${maint} scheduled`}/>
        <KPICard icon={ClipboardList} label="Pending WOs"     value={workOrders.filter(w=>w.status==='open').length} color="rose" trend={-5} sub="Work orders"/>
      </div>

      {/* Row 2: More KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard icon={Heart}      label="Health Score"       value={liveKPI.healthScore}  color="emerald" suffix="%" decimals={1}/>
        <KPICard icon={Gauge}      label="Availability"       value={liveKPI.availability} color="blue"    suffix="%" decimals={1}/>
        <KPICard icon={Clock}      label="MTTR (hrs)"         value={liveKPI.mttr}         color="purple"  decimals={1} sub="Mean time to repair"/>
        <KPICard icon={BarChart2}  label="MTBF (hrs)"         value={liveKPI.mtbf}         color="cyan"    sub="Mean time between failures"/>
      </div>

      {/* Row 3: Charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Downtime Trend */}
        <div className="glass p-5 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Downtime Trend</h3>
              <p className="text-xs" style={{ color:'rgba(255,255,255,0.35)' }}>Planned vs Unplanned (live, hrs)</p>
            </div>
            <div className="flex items-center gap-1 text-xs px-2 py-1 rounded-lg" style={{ background:'rgba(34,211,238,0.1)', color:'#22D3EE' }}>
              <span className="status-dot running" style={{ width:6,height:6 }} /> Live
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={liveChartData.trend}>
              <defs>
                <linearGradient id="gPlanned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gUnplanned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity={0.3}/>
                  <stop offset="100%" stopColor="#EF4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="time" tick={{ fill:'rgba(255,255,255,0.35)', fontSize:10 }} tickLine={false} axisLine={false} interval={4}/>
              <YAxis tick={{ fill:'rgba(255,255,255,0.35)', fontSize:10 }} tickLine={false} axisLine={false}/>
              <Tooltip content={<GlassTooltip />} />
              <Area type="monotone" dataKey="planned"   name="Planned"   stroke="#3B82F6" fill="url(#gPlanned)"   strokeWidth={2}/>
              <Area type="monotone" dataKey="unplanned" name="Unplanned" stroke="#EF4444" fill="url(#gUnplanned)" strokeWidth={2}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Downtime Causes */}
        <div className="glass p-5">
          <h3 className="text-sm font-bold text-white mb-1">Downtime Causes</h3>
          <p className="text-xs mb-4" style={{ color:'rgba(255,255,255,0.35)' }}>Top 5 root causes</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={liveChartData.downtime} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {liveChartData.downtime.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]}/>)}
              </Pie>
              <Tooltip content={<GlassTooltip />}/>
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-1 mt-1">
            {liveChartData.downtime.map((d,i) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i%COLORS.length] }}/>
                  <span style={{ color:'rgba(255,255,255,0.5)' }}>{d.name}</span>
                </div>
                <span className="font-semibold text-white">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 4: Monthly Maintenance + Utilization */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass p-5">
          <h3 className="text-sm font-bold text-white mb-1">Monthly Maintenance Cost</h3>
          <p className="text-xs mb-4" style={{ color:'rgba(255,255,255,0.35)' }}>PM vs CM (₹)</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={liveChartData.monthly} barSize={10} barGap={4}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false}/>
              <XAxis dataKey="month" tick={{ fill:'rgba(255,255,255,0.35)', fontSize:10 }} tickLine={false} axisLine={false}/>
              <YAxis tick={{ fill:'rgba(255,255,255,0.35)', fontSize:10 }} tickLine={false} axisLine={false} tickFormatter={v=>`₹${(v/1000).toFixed(0)}k`}/>
              <Tooltip content={<GlassTooltip/>}/>
              <Bar dataKey="cost" name="Total Cost ₹" fill="#8B5CF6" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass p-5">
          <h3 className="text-sm font-bold text-white mb-1">Asset Utilization</h3>
          <p className="text-xs mb-4" style={{ color:'rgba(255,255,255,0.35)' }}>By category (%)</p>
          {liveChartData.utilization.map((u, i) => (
            <div key={u.name} className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span style={{ color:'rgba(255,255,255,0.6)' }}>{u.name}</span>
                <span className="font-bold text-white">{u.value}%</span>
              </div>
              <div className="h-1.5 rounded-full" style={{ background:'rgba(255,255,255,0.08)' }}>
                <div className="h-full rounded-full transition-all duration-1000"
                  style={{ width:`${u.value}%`, background: [
                    'linear-gradient(90deg,#22D3EE,#3B82F6)',
                    'linear-gradient(90deg,#8B5CF6,#EC4899)',
                    'linear-gradient(90deg,#10B981,#22D3EE)',
                    'linear-gradient(90deg,#F59E0B,#EF4444)',
                    'linear-gradient(90deg,#3B82F6,#8B5CF6)',
                    'linear-gradient(90deg,#10B981,#3B82F6)',
                  ][i % 6] }}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 5: Live Asset Table + Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass p-5 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white">Live Equipment Status</h3>
            <button onClick={() => navigate('/assets')} className="text-xs flex items-center gap-1" style={{ color:'#22D3EE' }}>
              View all <ArrowUpRight size={11}/>
            </button>
          </div>
          <table className="glass-table w-full">
            <thead>
              <tr>
                <th>Asset</th><th>Category</th><th>Health</th><th>Temp</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {assets.slice(0,8).map(a => <LiveStatusRow key={a.id} asset={a}/>)}
            </tbody>
          </table>
        </div>

        <div className="glass p-5">
          <h3 className="text-sm font-bold text-white mb-4">Recent Activities</h3>
          <div className="flex flex-col gap-3">
            {[...workOrders.slice(0,3), ...history.slice(0,2)].map((item, i) => {
              const isWO = 'priority' in item;
              return (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5"
                    style={{ background: isWO ? 'rgba(245,158,11,0.12)' : 'rgba(16,185,129,0.12)' }}>
                    {isWO ? <AlertTriangle size={12} style={{ color:'#F59E0B'}}/> : <CheckCircle size={12} style={{ color:'#10B981'}}/>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{item.assetName || item.id}</p>
                    <p className="text-xs mt-0.5 truncate" style={{ color:'rgba(255,255,255,0.4)' }}>
                      {isWO ? item.desc : item.desc}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color:'rgba(255,255,255,0.25)' }}>
                      {isWO ? item.created : item.date}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fault Alert Banner */}
      {assets.filter(a=>a.status==='fault').length > 0 && (
        <div className="glass rounded-2xl p-4 flex items-center gap-4 border"
          style={{ borderColor:'rgba(239,68,68,0.3)', background:'rgba(239,68,68,0.06)' }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background:'rgba(239,68,68,0.15)' }}>
            <AlertTriangle size={18} style={{ color:'#EF4444' }} className="animate-pulse"/>
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-white">⚠️ {assets.filter(a=>a.status==='fault').length} Asset(s) in Fault State!</p>
            <p className="text-xs mt-0.5" style={{ color:'rgba(255,255,255,0.5)' }}>
              {assets.filter(a=>a.status==='fault').map(a=>a.name).join(' · ')} — Immediate attention required
            </p>
          </div>
          <button onClick={() => navigate('/breakdowns')} className="btn-primary px-4 py-2 text-xs flex items-center gap-1.5">
            <Zap size={12}/> Resolve Now
          </button>
        </div>
      )}
    </div>
  );
}
