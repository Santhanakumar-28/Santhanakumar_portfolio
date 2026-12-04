import { useApp } from '../context/AppContext';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const GlassTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-xl text-xs" style={{ background:'rgba(9,9,11,0.95)',border:'1px solid rgba(255,255,255,0.12)',backdropFilter:'blur(16px)' }}>
      <p className="font-semibold text-white mb-1">{label}</p>
      {payload.map((p,i) => <p key={i} style={{ color:p.color }}>{p.name}: {p.value}</p>)}
    </div>
  );
};

const OEE_DATA = [
  { month:'Jan', oee:78, availability:85, performance:88, quality:91 },
  { month:'Feb', oee:82, availability:88, performance:90, quality:93 },
  { month:'Mar', oee:75, availability:80, performance:85, quality:90 },
  { month:'Apr', oee:85, availability:91, performance:92, quality:94 },
  { month:'May', oee:79, availability:86, performance:89, quality:92 },
  { month:'Jun', oee:88, availability:93, performance:94, quality:95 },
  { month:'Jul', oee:84, availability:90, performance:91, quality:94 },
];

const ASSET_PERF = [
  { name:'CNC Alpha', health:92, uptime:96, oee:88 },
  { name:'Robot RA-7', health:88, uptime:94, oee:83 },
  { name:'Conv CB-12', health:75, uptime:82, oee:70 },
  { name:'Press HP-3', health:31, uptime:60, oee:42 },
  { name:'Comp AC-5', health:95, uptime:98, oee:92 },
  { name:'PLC-2', health:97, uptime:99, oee:96 },
];

function Gauge({ label, value, color }) {
  const r = 45;
  const circ = Math.PI * r; // half circle
  const dash = (value / 100) * circ;
  return (
    <div className="glass rounded-2xl p-4 flex flex-col items-center">
      <svg width={120} height={70} viewBox="0 0 120 70">
        <path d={`M 15 60 A 45 45 0 0 1 105 60`} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={8} strokeLinecap="round"/>
        <path d={`M 15 60 A 45 45 0 0 1 105 60`} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round"
          strokeDasharray={`${dash} ${circ - dash}`}
          style={{ filter:`drop-shadow(0 0 6px ${color})`, transition:'stroke-dasharray 1s ease' }}/>
        <text x="60" y="52" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800" fontFamily="Inter">{value}%</text>
      </svg>
      <p className="text-xs font-semibold mt-1" style={{ color:'rgba(255,255,255,0.55)' }}>{label}</p>
    </div>
  );
}

export default function Analytics() {
  const { liveKPI, liveChartData } = useApp();

  return (
    <div className="flex flex-col gap-5">
      {/* OEE Gauges */}
      <div>
        <h3 className="text-sm font-bold text-white mb-3">Overall Equipment Effectiveness (OEE)</h3>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
          <Gauge label="OEE"          value={84} color="#22D3EE"/>
          <Gauge label="Availability" value={Math.round(liveKPI.availability)} color="#10B981"/>
          <Gauge label="Performance"  value={91} color="#3B82F6"/>
          <Gauge label="Quality"      value={94} color="#8B5CF6"/>
          <Gauge label="Utilization"  value={Math.round(liveKPI.utilization)} color="#F59E0B"/>
        </div>
      </div>

      {/* OEE Trend */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">OEE Components — Monthly Trend</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={OEE_DATA}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)"/>
            <XAxis dataKey="month" tick={{ fill:'rgba(255,255,255,0.35)',fontSize:10 }} tickLine={false} axisLine={false}/>
            <YAxis domain={[60,100]} tick={{ fill:'rgba(255,255,255,0.35)',fontSize:10 }} tickLine={false} axisLine={false}/>
            <Tooltip content={<GlassTooltip/>}/>
            <Legend wrapperStyle={{ fontSize:11, color:'rgba(255,255,255,0.5)' }}/>
            <Line type="monotone" dataKey="oee"          name="OEE %"          stroke="#22D3EE" strokeWidth={2} dot={{ r:3, fill:'#22D3EE' }}/>
            <Line type="monotone" dataKey="availability" name="Availability %"  stroke="#10B981" strokeWidth={2} dot={{ r:3, fill:'#10B981' }}/>
            <Line type="monotone" dataKey="performance"  name="Performance %"   stroke="#3B82F6" strokeWidth={2} dot={{ r:3, fill:'#3B82F6' }}/>
            <Line type="monotone" dataKey="quality"      name="Quality %"       stroke="#8B5CF6" strokeWidth={2} dot={{ r:3, fill:'#8B5CF6' }}/>
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Asset Comparison */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-bold text-white mb-4">Asset Performance Comparison</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={ASSET_PERF} barSize={16} barGap={4}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false}/>
            <XAxis dataKey="name" tick={{ fill:'rgba(255,255,255,0.35)',fontSize:9 }} tickLine={false} axisLine={false}/>
            <YAxis domain={[0,100]} tick={{ fill:'rgba(255,255,255,0.35)',fontSize:10 }} tickLine={false} axisLine={false}/>
            <Tooltip content={<GlassTooltip/>}/>
            <Legend wrapperStyle={{ fontSize:11, color:'rgba(255,255,255,0.5)' }}/>
            <Bar dataKey="health"  name="Health %"  fill="#10B981" radius={[3,3,0,0]}/>
            <Bar dataKey="uptime"  name="Uptime %"  fill="#3B82F6" radius={[3,3,0,0]}/>
            <Bar dataKey="oee"     name="OEE %"     fill="#8B5CF6" radius={[3,3,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Live KPI strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label:'MTTR', value:`${liveKPI.mttr}h`, sub:'Mean Time to Repair', color:'#F59E0B' },
          { label:'MTBF', value:`${liveKPI.mtbf}h`, sub:'Mean Time Between Failures', color:'#22D3EE' },
          { label:'Downtime Cost', value:`₹${(liveKPI.mttr*8500).toFixed(0)}`, sub:'Estimated daily loss', color:'#EF4444' },
          { label:'PM Compliance', value:'87%', sub:'On-time PM tasks', color:'#10B981' },
        ].map(k => (
          <div key={k.label} className="glass rounded-2xl p-4">
            <div className="text-xl font-black mb-0.5" style={{ color:k.color }}>{k.value}</div>
            <div className="text-xs font-semibold text-white">{k.label}</div>
            <div className="text-xs mt-0.5" style={{ color:'rgba(255,255,255,0.35)' }}>{k.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
