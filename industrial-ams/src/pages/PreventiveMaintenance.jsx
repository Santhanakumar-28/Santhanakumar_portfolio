import { useState } from 'react';
import { Calendar, Clock, CheckCircle2, Plus, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PM_TASKS = [
  { id:'PM-001', asset:'CNC Machine Alpha', freq:'Monthly', lastDone:'2024-06-10', nextDue:'2024-07-10', assignee:'Ravi Kumar', duration:4, status:'due', tasks:['Lubrication','Coolant check','Calibration','Chip removal'] },
  { id:'PM-002', asset:'Robotic Arm RA-7', freq:'Monthly', lastDone:'2024-06-15', nextDue:'2024-07-15', assignee:'Ankit Sharma', duration:5, status:'upcoming', tasks:['Axis calibration','Joint lube','Safety sensor test','Firmware check'] },
  { id:'PM-003', asset:'Air Compressor AC-5', freq:'Monthly', lastDone:'2024-06-28', nextDue:'2024-07-28', assignee:'Priya Singh', duration:3, status:'upcoming', tasks:['Filter cleaning','Oil change','Pressure calibration','Belt inspection'] },
  { id:'PM-004', asset:'PLC Controller PLC-2', freq:'Quarterly', lastDone:'2024-07-01', nextDue:'2024-10-01', assignee:'Kiran Nair', duration:2, status:'scheduled', tasks:['Firmware update','Config backup','I/O test','Sensor calibration'] },
  { id:'PM-005', asset:'Generator GEN-1', freq:'Monthly', lastDone:'2024-05-15', nextDue:'2024-07-15', assignee:'Ramesh Iyer', duration:4, status:'overdue', tasks:['Load test','Fuel system','Air filter','Battery check'] },
  { id:'PM-006', asset:'Forklift FL-09', freq:'Monthly', lastDone:'2024-07-01', nextDue:'2024-08-01', assignee:'Vikram Joshi', duration:3, status:'completed', tasks:['Brake inspection','Hydraulic fluid','Tire check','Horn test'] },
];

const STATUS = { overdue:'fault', due:'amber', upcoming:'blue', scheduled:'maintenance', completed:'completed' };
const STATUS_LABELS = { overdue:'Overdue', due:'Due Today', upcoming:'Upcoming', scheduled:'Scheduled', completed:'Completed' };

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function PreventiveMaintenance() {
  const [selectedMonth, setSelectedMonth] = useState(6); // July
  const [view, setView] = useState('list');

  const stats = {
    overdue: PM_TASKS.filter(t=>t.status==='overdue').length,
    due: PM_TASKS.filter(t=>t.status==='due').length,
    upcoming: PM_TASKS.filter(t=>t.status==='upcoming').length,
    completed: PM_TASKS.filter(t=>t.status==='completed').length,
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { k:'overdue',   label:'Overdue',   color:'#EF4444' },
          { k:'due',       label:'Due Today',  color:'#F59E0B' },
          { k:'upcoming',  label:'Upcoming',   color:'#3B82F6' },
          { k:'completed', label:'Completed',  color:'#10B981' },
        ].map(s => (
          <div key={s.k} className="glass rounded-2xl p-4">
            <div className="text-2xl font-black" style={{ color:s.color }}>{stats[s.k]}</div>
            <div className="text-xs mt-1" style={{ color:'rgba(255,255,255,0.4)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Month Selector */}
      <div className="glass rounded-2xl p-4 flex items-center gap-2 overflow-x-auto">
        <Calendar size={14} style={{ color:'rgba(255,255,255,0.4)', flexShrink:0 }}/>
        {MONTHS.map((m,i) => (
          <button key={m} onClick={() => setSelectedMonth(i)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold flex-shrink-0 transition-all"
            style={{ background: i===selectedMonth?'rgba(34,211,238,0.12)':'rgba(255,255,255,0.04)', color: i===selectedMonth?'#22D3EE':'rgba(255,255,255,0.4)', border: i===selectedMonth?'1px solid rgba(34,211,238,0.25)':'1px solid transparent' }}>
            {m}
          </button>
        ))}
      </div>

      {/* PM Task List */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">PM Schedule — {MONTHS[selectedMonth]} 2024</h3>
          <button className="btn-primary px-3 py-1.5 text-xs flex items-center gap-1.5"><Plus size={12}/>Add PM Task</button>
        </div>
        {PM_TASKS.map(task => {
          const stC = STATUS[task.status] || 'blue';
          return (
            <div key={task.id} className="glass rounded-2xl p-5 flex items-start gap-4 card-hover">
              <div className="flex flex-col items-center gap-1">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: task.status==='overdue'?'rgba(239,68,68,0.12)':task.status==='completed'?'rgba(16,185,129,0.12)':'rgba(34,211,238,0.08)' }}>
                  {task.status==='completed' ? <CheckCircle2 size={16} style={{ color:'#10B981' }}/> : <Calendar size={16} style={{ color: task.status==='overdue'?'#F87171':'#22D3EE' }}/>}
                </div>
                <div className="w-px flex-1 min-h-8" style={{ background:'rgba(255,255,255,0.07)' }}/>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-xs font-mono font-bold" style={{ color:'#22D3EE' }}>{task.id}</span>
                  <span className={`badge badge-${stC}`}>{STATUS_LABELS[task.status]}</span>
                  <span className="text-xs px-2 py-0.5 rounded-lg" style={{ background:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.4)' }}>{task.freq}</span>
                </div>
                <p className="text-sm font-bold text-white mb-2">{task.asset}</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {task.tasks.map(t => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-lg" style={{ background:'rgba(255,255,255,0.05)', color:'rgba(255,255,255,0.45)' }}>{t}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4 text-xs" style={{ color:'rgba(255,255,255,0.35)' }}>
                  <span>Next due: <strong className="text-white">{task.nextDue}</strong></span>
                  <span>Assigned: {task.assignee}</span>
                  <span><Clock size={9} className="inline mr-0.5"/>{task.duration}h estimated</span>
                </div>
              </div>
              <button className="btn-glass px-3 py-1.5 text-xs flex items-center gap-1">
                View <ChevronRight size={10}/>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
