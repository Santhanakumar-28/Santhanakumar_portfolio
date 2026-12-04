import { useApp } from '../context/AppContext';
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const GlassTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-xl text-xs" style={{ background:'rgba(9,9,11,0.95)',border:'1px solid rgba(255,255,255,0.12)' }}>
      <p className="font-semibold text-white mb-1">{label}</p>
      {payload.map((p,i) => <p key={i} style={{ color:p.color }}>{p.name}: {p.value}</p>)}
    </div>
  );
};

const PARETO = [
  { cause:'Bearing Failure', hours:34, cumulative:34 },
  { cause:'Seal Leakage', hours:22, cumulative:56 },
  { cause:'Electrical Fault', hours:18, cumulative:74 },
  { cause:'Overheating', hours:14, cumulative:88 },
  { cause:'Belt Wear', hours:12, cumulative:100 },
];

const MONTHLY_DT = [
  { month:'Jan', planned:12, unplanned:8 },
  { month:'Feb', planned:10, unplanned:6 },
  { month:'Mar', planned:14, unplanned:12 },
  { month:'Apr', planned:11, unplanned:7 },
  { month:'May', planned:9, unplanned:10 },
  { month:'Jun', planned:8, unplanned:5 },
  { month:'Jul', planned:6, unplanned:3 },
];

const ASSET_DT = [
  { name:'Conv CB-07', hours:35.2, cost:299200, category:'Conveyor Belt' },
  { name:'Press HP-3', hours:22.7, cost:192950, category:'Hydraulic Press' },
  { name:'Conv CB-12', hours:18.5, cost:157250, category:'Conveyor Belt' },
  { name:'Gen GEN-1',  hours:14.0, cost:119000, category:'Generator' },
  { name:'Comp AC-2',  hours:8.2,  cost:69700,  category:'Compressor' },
];

const DT_COLORS = ['#EF4444','#F59E0B','#3B82F6','#8B5CF6','#10B981'];

export default function DowntimeAnalysis() {
  const totalDT = ASSET_DT.reduce((s,a)=>s+a.hours,0);
  const totalCost = ASSET_DT.reduce((s,a)=>s+a.cost,0);

  return (
    <div className="flex flex-col gap-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label:'Total Downtime',   value:`${totalDT.toFixed(1)}h`, color:'#EF4444' },
          { label:'Cost of Downtime', value:`₹${(totalCost/1000).toFixed(0)}K`, color:'#F59E0B' },
          { label:'Unplanned %',      value:'43%', color:'#8B5CF6' },
          { label:'Avg MTTR',         value:'5.8h', color:'#22D3EE' },
        ].map(k => (
          <div key={k.label} className="glass rounded-2xl p-4">
            <div className="text-2xl font-black" style={{ color:k.color }}>{k.value}</div>
            <div className="text-xs mt-1" style={{ color:'rgba(255,255,255,0.4)' }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Pareto Chart */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">Pareto — Top Downtime Causes</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={PARETO} barSize={28}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false}/>
            <XAxis dataKey="cause" tick={{ fill:'rgba(255,255,255,0.35)',fontSize:9 }} tickLine={false} axisLine={false}/>
            <YAxis yAxisId="left" tick={{ fill:'rgba(255,255,255,0.35)',fontSize:9 }} tickLine={false} axisLine={false}/>
            <Tooltip content={<GlassTooltip/>}/>
            <Bar yAxisId="left" dataKey="hours" name="Downtime Hours" radius={[4,4,0,0]}>
              {PARETO.map((_,i) => <Cell key={i} fill={DT_COLORS[i%DT_COLORS.length]}/>)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Planned vs Unplanned */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">Planned vs Unplanned Downtime (hrs/month)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={MONTHLY_DT}>
            <defs>
              <linearGradient id="gPlan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.3}/>
                <stop offset="100%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="gUnplan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EF4444" stopOpacity={0.3}/>
                <stop offset="100%" stopColor="#EF4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)"/>
            <XAxis dataKey="month" tick={{ fill:'rgba(255,255,255,0.35)',fontSize:10 }} tickLine={false} axisLine={false}/>
            <YAxis tick={{ fill:'rgba(255,255,255,0.35)',fontSize:10 }} tickLine={false} axisLine={false}/>
            <Tooltip content={<GlassTooltip/>}/>
            <Area type="monotone" dataKey="planned" name="Planned hrs" stroke="#3B82F6" fill="url(#gPlan)" strokeWidth={2}/>
            <Area type="monotone" dataKey="unplanned" name="Unplanned hrs" stroke="#EF4444" fill="url(#gUnplan)" strokeWidth={2}/>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Asset Ranking Table */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">Asset Downtime Ranking</h3>
        <table className="glass-table">
          <thead><tr><th>Rank</th><th>Asset</th><th>Category</th><th>Downtime (h)</th><th>Est. Cost</th><th>% of Total</th></tr></thead>
          <tbody>
            {ASSET_DT.map((a,i) => (
              <tr key={a.name}>
                <td><span className="font-bold text-xs" style={{ color: i===0?'#EF4444':i===1?'#F59E0B':'rgba(255,255,255,0.5)' }}>#{i+1}</span></td>
                <td><span className="font-semibold text-white text-xs">{a.name}</span></td>
                <td><span className="text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>{a.category}</span></td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 rounded-full" style={{ background:'rgba(255,255,255,0.08)' }}>
                      <div className="h-full rounded-full" style={{ width:`${(a.hours/totalDT)*100}%`, background: DT_COLORS[i%DT_COLORS.length] }}/>
                    </div>
                    <span className="text-xs font-semibold text-white">{a.hours}h</span>
                  </div>
                </td>
                <td><span className="text-xs font-semibold" style={{ color:'#F59E0B' }}>₹{a.cost.toLocaleString()}</span></td>
                <td><span className="text-xs font-bold" style={{ color:DT_COLORS[i%DT_COLORS.length] }}>{((a.hours/totalDT)*100).toFixed(1)}%</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
