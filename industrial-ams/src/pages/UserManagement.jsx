import { useState } from 'react';
import { Users, Plus, Shield, Mail, X, CheckCircle } from 'lucide-react';

const INITIAL_USERS = [
  { id:'U001', name:'Admin Manager',   email:'admin@industrialams.com',   role:'admin',      lastActive:'Just now',     status:'online' },
  { id:'U002', name:'Ravi Kumar',      email:'ravi@industrialams.com',    role:'technician', lastActive:'2 min ago',    status:'online' },
  { id:'U003', name:'Priya Singh',     email:'priya@industrialams.com',   role:'technician', lastActive:'15 min ago',   status:'online' },
  { id:'U004', name:'Plant Manager',   email:'pm@industrialams.com',      role:'manager',    lastActive:'1 hour ago',   status:'away' },
  { id:'U005', name:'Ankit Sharma',    email:'ankit@industrialams.com',   role:'technician', lastActive:'3 hours ago',  status:'offline' },
  { id:'U006', name:'Safety Officer',  email:'safety@industrialams.com',  role:'viewer',     lastActive:'Yesterday',    status:'offline' },
  { id:'U007', name:'Kiran Nair',      email:'kiran@industrialams.com',   role:'technician', lastActive:'30 min ago',   status:'online' },
];

const ROLE_STYLES = {
  admin:      { color:'#A78BFA', bg:'rgba(139,92,246,0.15)', border:'rgba(139,92,246,0.3)', label:'Super Admin' },
  manager:    { color:'#60A5FA', bg:'rgba(59,130,246,0.15)', border:'rgba(59,130,246,0.3)',  label:'Manager' },
  technician: { color:'#22D3EE', bg:'rgba(34,211,238,0.15)', border:'rgba(34,211,238,0.3)', label:'Technician' },
  viewer:     { color:'#9CA3AF', bg:'rgba(107,114,128,0.15)',border:'rgba(107,114,128,0.3)', label:'Viewer' },
};
const STATUS_C = { online:'#10B981', away:'#F59E0B', offline:'#6B7280' };

export default function UserManagement() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [showInvite, setShowInvite] = useState(false);
  const [invite, setInvite] = useState({ name:'', email:'', role:'technician' });

  return (
    <div className="flex flex-col gap-5">
      {/* Invite Modal */}
      {showInvite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background:'rgba(0,0,0,0.7)', backdropFilter:'blur(8px)' }}>
          <div className="glass-strong rounded-3xl p-6 w-full max-w-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-white">Invite User</h3>
              <button onClick={()=>setShowInvite(false)} style={{ color:'rgba(255,255,255,0.4)' }}><X size={18}/></button>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs text-gray-400 block mb-1">Full Name</label>
                <input value={invite.name} onChange={e=>setInvite({...invite,name:e.target.value})}
                  className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }} placeholder="Full name"/>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Email</label>
                <input value={invite.email} onChange={e=>setInvite({...invite,email:e.target.value})}
                  className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }} placeholder="email@company.com"/>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Role</label>
                <select value={invite.role} onChange={e=>setInvite({...invite,role:e.target.value})}
                  className="glass-input w-full px-3 py-2 text-sm" style={{ color:'#fff' }}>
                  {['admin','manager','technician','viewer'].map(r => <option key={r} value={r} style={{background:'#09090B'}} >{ROLE_STYLES[r].label}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={()=>setShowInvite(false)} className="btn-glass flex-1 py-2.5 text-sm">Cancel</button>
              <button onClick={()=>{
                if (!invite.name || !invite.email) return;
                setUsers(prev => [...prev, { id:`U${String(prev.length+1).padStart(3,'0')}`, ...invite, lastActive:'Just now', status:'online' }]);
                setShowInvite(false);
                setInvite({ name:'', email:'', role:'technician' });
              }} className="btn-primary flex-1 py-2.5 text-sm font-bold">
                Send Invite
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {Object.entries(ROLE_STYLES).map(([role, style]) => (
          <div key={role} className="glass rounded-2xl p-4">
            <div className="text-xl font-black" style={{ color:style.color }}>{users.filter(u=>u.role===role).length}</div>
            <div className="text-xs mt-1" style={{ color:'rgba(255,255,255,0.4)' }}>{style.label}s</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-white">All Users ({users.length})</h3>
          <button onClick={()=>setShowInvite(true)} className="btn-primary px-3 py-1.5 text-xs flex items-center gap-1.5 font-bold">
            <Plus size={12}/> Invite User
          </button>
        </div>
        <table className="glass-table">
          <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Status</th><th>Last Active</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map(u => {
              const r = ROLE_STYLES[u.role];
              return (
                <tr key={u.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background:'linear-gradient(135deg,#8B5CF6,#3B82F6)' }}>
                        {u.name.charAt(0)}
                      </div>
                      <span className="text-xs font-semibold text-white">{u.name}</span>
                    </div>
                  </td>
                  <td><span className="text-xs" style={{ color:'rgba(255,255,255,0.4)' }}>{u.email}</span></td>
                  <td>
                    <span className="badge text-xs" style={{ background:r.bg, color:r.color, border:`1px solid ${r.border}` }}>
                      <Shield size={8}/>{r.label}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className="status-dot" style={{ background:STATUS_C[u.status], display:'inline-block', width:7, height:7, borderRadius:'50%' }}/>
                      <span className="text-xs capitalize" style={{ color:STATUS_C[u.status] }}>{u.status}</span>
                    </div>
                  </td>
                  <td><span className="text-xs" style={{ color:'rgba(255,255,255,0.3)' }}>{u.lastActive}</span></td>
                  <td>
                    <button onClick={()=>setUsers(prev=>prev.filter(x=>x.id!==u.id))}
                      className="text-xs px-2 py-1 rounded-lg transition-all"
                      style={{ background:'rgba(239,68,68,0.08)', color:'#F87171', border:'1px solid rgba(239,68,68,0.2)' }}>
                      Remove
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
