import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserCog, Star, CheckCircle, Clock, Zap } from 'lucide-react';

const SKILL_COLORS = {
  CNC:'rgba(34,211,238,0.15)', Hydraulics:'rgba(59,130,246,0.15)', PLC:'rgba(139,92,246,0.15)',
  Robotics:'rgba(16,185,129,0.15)', Electrical:'rgba(245,158,11,0.15)', Mechanical:'rgba(239,68,68,0.15)',
  Conveyor:'rgba(34,211,238,0.12)', Pump:'rgba(139,92,246,0.12)', Pneumatics:'rgba(59,130,246,0.12)',
  Safety:'rgba(16,185,129,0.12)', SCADA:'rgba(245,158,11,0.12)', HMI:'rgba(34,211,238,0.12)',
  Forklift:'rgba(59,130,246,0.12)', Generators:'rgba(245,158,11,0.12)',
};
const SKILL_TEXT = {
  CNC:'#22D3EE', Hydraulics:'#60A5FA', PLC:'#A78BFA', Robotics:'#34D399', Electrical:'#FBBF24',
  Mechanical:'#F87171', Conveyor:'#22D3EE', Pump:'#A78BFA', Pneumatics:'#60A5FA',
  Safety:'#34D399', SCADA:'#FBBF24', HMI:'#22D3EE', Forklift:'#60A5FA', Generators:'#FBBF24',
};

function StatusDot({ status }) {
  const colors = { available:'#10B981', busy:'#F59E0B', offline:'#6B7280' };
  return <span className="status-dot" style={{ background: colors[status], display:'inline-block', width:8, height:8, borderRadius:'50%', flexShrink:0 }}/>;
}

export default function TechnicianAssignment() {
  const { technicians, workOrders } = useApp();
  const [selected, setSelected] = useState(null);

  const getAssignedWOs = (tech) => workOrders.filter(wo => wo.assignee === tech.name && wo.status !== 'completed');

  return (
    <div className="flex flex-col gap-5">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:'Available', value: technicians.filter(t=>t.status==='available').length, color:'#10B981' },
          { label:'Busy', value: technicians.filter(t=>t.status==='busy').length, color:'#F59E0B' },
          { label:'Offline', value: technicians.filter(t=>t.status==='offline').length, color:'#6B7280' },
        ].map(s => (
          <div key={s.label} className="glass rounded-2xl p-4 text-center">
            <div className="text-2xl font-black" style={{ color:s.color }}>{s.value}</div>
            <div className="text-xs mt-1" style={{ color:'rgba(255,255,255,0.4)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Technician Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {technicians.map(tech => {
          const wos = getAssignedWOs(tech);
          return (
            <div key={tech.id} onClick={() => setSelected(selected===tech.id ? null : tech.id)}
              className="glass rounded-2xl p-5 card-hover cursor-pointer relative overflow-hidden">
              {/* Status top-right */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5">
                <StatusDot status={tech.status}/>
                <span className="text-xs capitalize" style={{ color: tech.status==='available'?'#34D399':tech.status==='busy'?'#FBBF24':'#9CA3AF' }}>
                  {tech.status}
                </span>
              </div>
              {/* Avatar */}
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-base font-black mb-3"
                style={{ background:'linear-gradient(135deg,#8B5CF6,#3B82F6)', color:'#fff' }}>
                {tech.avatar}
              </div>
              <p className="text-sm font-bold text-white">{tech.name}</p>
              <p className="text-xs mb-3" style={{ color:'rgba(255,255,255,0.4)' }}>{tech.role}</p>
              {/* Workload */}
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color:'rgba(255,255,255,0.4)' }}>Workload</span>
                  <span className="font-bold" style={{ color: tech.workload>80?'#F87171':tech.workload>50?'#FBBF24':'#34D399' }}>{tech.workload}%</span>
                </div>
                <div className="h-1.5 rounded-full" style={{ background:'rgba(255,255,255,0.08)' }}>
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{ width:`${tech.workload}%`, background: tech.workload>80?'#EF4444':tech.workload>50?'#F59E0B':'#10B981' }}/>
                </div>
              </div>
              {/* Skills */}
              <div className="flex flex-wrap gap-1 mb-3">
                {tech.skills.map(s => (
                  <span key={s} className="text-xs px-2 py-0.5 rounded-lg" style={{ background: SKILL_COLORS[s]||'rgba(255,255,255,0.08)', color: SKILL_TEXT[s]||'rgba(255,255,255,0.5)' }}>
                    {s}
                  </span>
                ))}
              </div>
              {/* Assigned count */}
              <div className="flex items-center gap-1.5 text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>
                <Clock size={10}/>{wos.length} active task{wos.length!==1?'s':''}
              </div>
              {/* Expanded: show WOs */}
              {selected === tech.id && wos.length > 0 && (
                <div className="mt-3 pt-3 border-t flex flex-col gap-2" style={{ borderColor:'rgba(255,255,255,0.08)' }}>
                  {wos.map(wo => (
                    <div key={wo.id} className="flex items-start gap-2">
                      <Zap size={10} style={{ color:'#F59E0B', flexShrink:0, marginTop:2 }}/>
                      <div>
                        <p className="text-xs font-semibold text-white">{wo.id}</p>
                        <p className="text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>{wo.assetName}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
